const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const path = require('node:path');
const yaml = require('js-yaml');
const Ajv = require('ajv/dist/2020').default;
const ajv = new Ajv({ strict: false, allErrors: true });
require('ajv-formats')(ajv);
const root = process.argv[2] ?? '.';
const read = file => new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(path.join(root, file)));
function parse(source) {
  let forbidden = false;
  const result = yaml.load(source, { schema: yaml.CORE_SCHEMA, listener(event, state) {
    if (event === 'close' && (state.anchor || (state.tag && state.tag !== '?' && state.tag !== '!' && !state.tag.startsWith('tag:yaml.org,2002:')))) forbidden = true;
  } });
  assert(!forbidden, 'YAML anchor or custom tag');
  function check(value) {
    if (typeof value === 'number') assert(Number.isFinite(value));
    if (value && typeof value === 'object') {
      assert(!Object.hasOwn(value, '<<'), 'merge key');
      Object.values(value).forEach(check);
    }
  }
  check(result);
  return result;
}
assert.throws(() => parse('key: 1\nkey: 2'));
assert.throws(() => parse('key: &a 1\nother: *a'));
assert.throws(() => parse('---\na: 1\n---\nb: 2'));
const schema = {};
for (const file of fs.readdirSync(path.join(root, 'schemas'))) {
  const definition = JSON.parse(read('schemas/' + file));
  assert(ajv.validateSchema(definition), file);
  ajv.addSchema(definition, definition.$id ?? file);
  schema[file.split('.schema.json')[0]] = definition;
}
for (const [key, definition] of Object.entries(schema)) ajv.getSchema(definition.$id ?? key + '.schema.json');
const records = new Map();
const yamlCounts = [];
const domainFiles = ['identity', 'authentication', 'session-and-token-management', 'authorization', 'protocols-and-federation', 'infrastructure'];
const criterionDirs = domainFiles.map(name => 'criteria/' + name);
for (const directory of [...criterionDirs, 'vocabulary', 'taxonomy', 'references', 'security-gates', 'scenarios', 'conformance-claims']) {
  const files = fs.readdirSync(path.join(root, directory)).filter(name => name.endsWith('.yaml'));
  yamlCounts.push(directory + '=' + files.length);
  for (const file of files) {
    const name = directory + '/' + file;
    const value = parse(read(name));
    const kind = criterionDirs.includes(directory) ? 'criterion-catalog' : { vocabulary: 'vocabulary', taxonomy: 'taxonomy' }[directory];
    if (kind) {
      const validate = ajv.getSchema(schema[kind].$id ?? kind + '.schema.json');
      if (!validate(value)) {
        console.error(name, validate.errors);
        process.exitCode = 1;
      }
    }
    records.set(name, value);
  }
}
if (process.exitCode) process.exit(process.exitCode);

const catalogs = [...records].filter(([file]) => criterionDirs.some(dir => file.startsWith(dir + '/'))).map(([, catalog]) => catalog);
const pilot = catalogs.find(catalog => catalog.catalog_id === 'CAT-IDN-01');
const domains = new Map(domainFiles.map(name => {
  const taxonomy = records.get('taxonomy/' + name + '.yaml');
  return [taxonomy.domain, {
    taxonomy,
    gateCatalog: records.get('security-gates/' + name + '.yaml'),
    scenarioRegistry: records.get('scenarios/' + name + '.yaml'),
    claimRegistry: records.get('conformance-claims/' + name + '.yaml'),
  }];
}));
const vocab = new Map();
const references = new Map();
for (const [file, value] of records) {
  if (file.startsWith('references/')) {
    for (const ref of value.references) {
      assert(!references.has(ref.id), ref.id);
      assert.equal(ref.ars_adoption_status, 'Candidate');
      references.set(ref.id, { ...ref, registry_version: value.registry_version });
    }
  }
  if (!file.startsWith('vocabulary/')) continue;
  assert(!vocab.has(value.category), value.category);
  const keys = new Set(value.entries.map(entry => entry.key));
  assert.equal(keys.size, value.entries.length, file + ' duplicate vocabulary key');
  vocab.set(value.category, { version: value.catalog_version, keys });
}
function resolve(category, key, dependencies) {
  if (dependencies) assert(dependencies[category], 'Missing declared dependency ' + category);
  assert(vocab.get(category)?.keys.has(key), 'Unresolved ' + category + ':' + key);
}
const expressionSchema = schema.criterion.$id ?? 'criterion.schema.json';
const validateExpression = ajv.getSchema(expressionSchema + '#/$defs/applicabilityExpression');
const applicabilityCategories = {
  responsibility: 'RSP', 'required-capability': 'CAP', 'implemented-capability': 'CAP',
  mechanism: 'MEC', configuration: 'CFG',
};
function inspectExpression(node, dependencies, domain) {
  const { scenarioRegistry, claimRegistry } = domains.get(domain);
  if (node.type === 'scenario') {
    if (dependencies) assert.equal(dependencies.scenarios, scenarioRegistry.registry_version, 'Scenario registry dependency');
    assert(scenarioRegistry.scenarios.some(scenario => scenario.id === node.value), 'Unresolved scenario: ' + node.value);
  } else if (node.type === 'conformance-claim') {
    assert.equal(dependencies?.conformance_claims, claimRegistry?.registry_version, 'Conformance claim registry dependency');
    assert(claimRegistry?.claims.some(claim => claim.id === node.value), 'Unresolved conformance claim: ' + node.value);
  } else if (node.type) {
    const category = applicabilityCategories[node.type];
    assert(category, 'Unbound condition category: ' + node.type);
    resolve(category, node.value, dependencies?.vocabulary);
  } else if (node.not) inspectExpression(node.not, dependencies, domain);
  else (node.all ?? node.any ?? []).forEach(child => inspectExpression(child, dependencies, domain));
}
function checkExpression(node, dependencies, domain = 'IDN') {
  assert(validateExpression(node), ajv.errorsText(validateExpression.errors));
  inspectExpression(node, dependencies, domain);
}
function uniqueById(items, label) {
  const index = new Map();
  for (const item of items) {
    assert(!index.has(item.id), 'Duplicate ' + label + ': ' + item.id);
    index.set(item.id, item);
  }
  return index;
}
const criteria = uniqueById(catalogs.flatMap(catalog => catalog.criteria), 'criterion');
const gates = uniqueById([...domains.values()].flatMap(record => record.gateCatalog.gates), 'gate');
for (const { taxonomy, scenarioRegistry, claimRegistry } of domains.values()) {
  assert.equal(scenarioRegistry.status, 'draft');
  assert.equal(scenarioRegistry.standard_version, taxonomy.standard_version);
  for (const scenario of uniqueById(scenarioRegistry.scenarios, 'scenario').values()) {
    assert.match(scenario.id, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
    assert.equal(scenario.status, scenarioRegistry.status);
    assert(Number.isInteger(scenario.revision) && scenario.revision >= 1, scenario.id);
    assert(scenario.title?.trim() && scenario.scope?.trim() && scenario.required_outcome?.trim(), scenario.id);
    resolve('SCN', scenario.family);
  }
  if (claimRegistry) {
    assert.equal(claimRegistry.status, 'draft');
    assert.equal(claimRegistry.standard_version, taxonomy.standard_version);
    for (const claim of uniqueById(claimRegistry.claims, 'conformance claim').values()) {
      assert.match(claim.id, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
      assert.equal(claim.status, claimRegistry.status);
      assert(Number.isInteger(claim.revision) && claim.revision >= 1, claim.id);
      const reference = references.get(claim.reference_id);
      assert(reference && reference.domains.includes(taxonomy.domain), claim.id);
      assert.equal(reference.version, claim.version, claim.id);
      assert(claim.role?.trim() && claim.scope?.trim() && claim.sections?.every(section => section.trim()), claim.id);
    }
  }
}
const owners = new Map(catalogs.flatMap(catalog => catalog.criteria.map(c => [c.id, catalog])));
const catalogsById = new Map(catalogs.map(catalog => [catalog.catalog_id, catalog]));
const catalogIds = new Set();
const subdomains = uniqueById([...domains.values()].flatMap(record => record.taxonomy.subdomains), 'taxonomy subdomain');
const coveredSubdomains = new Set();
const reviewRows = read('assessment/criterion-consistency.jsonl').trim().split(/\r?\n/).map(line => JSON.parse(line));
const review = uniqueById(reviewRows, 'review disposition');
assert.equal(review.size, criteria.size, 'Criterion consistency register coverage');

function checkScoringStructure(criterion) {
  const { id, assessment, configuration } = criterion;
  assert(configuration?.aggregation, id + ' missing explicit aggregation');
  assert(['single-instance', 'minimum-satisfaction', 'separate-results'].includes(configuration.aggregation), id + ' invalid aggregation');
  const texts = Object.values(assessment.anchors).map(text => text.trim().replace(/\s+/g, ' ').toLowerCase());
  assert(texts.every(Boolean) && new Set(texts).size === texts.length, id + ' duplicate or empty anchors');
  for (const text of [criterion.requirement, criterion.evidence.minimum_evidence, ...texts]) {
    for (const reference of text.matchAll(/\b(?:ATH|AZN|IDN|INF|PFD|STM)-\d{2}-[CQE]-\d{3}\b/gi)) {
      const target = reference[0].toUpperCase();
      assert(criteria.has(target) && target !== id, id + ' unsupported criterion reference ' + target);
    }
  }
}

function checkRevision(prior, current) {
  const { revision: oldRevision, ...oldDefinition } = prior;
  const { revision: newRevision, ...newDefinition } = current;
  const changed = canonicalContext(oldDefinition) !== canonicalContext(newDefinition);
  assert(changed ? newRevision > oldRevision : newRevision === oldRevision, current.id + ' inconsistent revision');
  return changed;
}

const anchors = { binary: ['0', '4'], ternary: ['0', '2', '4'], ordinal: ['0', '1', '2', '3', '4'] };

function validateCriterion(criterion, catalog, subdomain, topics) {
  const dependencies = catalog.dependencies;
  const bind = (category, key) => resolve(category, key, dependencies.vocabulary);
  const c = criterion.classification;
  assert.equal(criterion.status, catalog.status, criterion.id);
  assert.equal(c.assessment_type, catalog.classification.assessment_type);
  assert.equal(c.domain, catalog.classification.domain);
  assert.equal(c.subdomain, subdomain.id);
  assert(topics.has(c.topic), criterion.id);
  assert(criterion.id.startsWith(c.subdomain.replace('.', '-') + '-' + c.dimension[0].toUpperCase() + '-'));
  checkExpression(criterion.applicability.expression, dependencies, c.domain);
  for (const key of [...(criterion.responsibility?.primary ?? []), ...(criterion.responsibility?.related ?? [])]) bind('RSP', key);
  for (const method of criterion.evidence.verification_methods) bind('VFM', method);
  for (const v of criterion.evidence.verification_paths ?? []) for (const method of v.methods) bind('VFM', method);
  for (const key of criterion.security?.properties ?? []) bind('SEC', key);
  for (const key of criterion.security?.threats ?? []) bind('THR', key);
  for (const key of criterion.configuration?.conditions ?? []) bind('CFG', key);
  for (const key of criterion.tags ?? []) bind('TAG', key);
  for (const key of ['related', 'prerequisites', 'shared_evidence']) {
    for (const id of criterion.relationships?.[key] ?? []) {
      const target = owners.get(id);
      assert(id !== criterion.id && target, criterion.id + ' -> ' + id);
      if (target !== catalog) {
        assert.equal(dependencies.criterion_catalogs?.[target.catalog_id], target.catalog_version, criterion.id + ' -> ' + id);
      }
    }
  }
  for (const domain of criterion.relationships?.cross_domains ?? []) assert.notEqual(domain, c.domain, criterion.id);
  const gateCatalog = domains.get(c.domain).gateCatalog;
  const gateConditions = criterion.security?.gate_conditions ?? [];
  if (gateConditions.length) assert.equal(dependencies.security_gates, gateCatalog.catalog_version, criterion.id);
  for (const { gate_id } of gateConditions) {
    assert(gateCatalog.gates.some(gate => gate.id === gate_id && gate.related_criteria?.includes(criterion.id)), criterion.id + ' -> ' + gate_id);
  }
  for (const mapping of criterion.references ?? []) {
    const record = references.get(mapping.reference_id);
    assert(record && record.registry_version === dependencies.references, mapping.reference_id);
    assert(record.domains.includes(c.domain), criterion.id);
    assert.equal(record.version, mapping.version);
    assert(record.reference_roles.includes(mapping.role));
    if (mapping.verification_status === 'verified') {
      assert(record.verification.identity_verified && record.verification.version_verified &&
        record.verification.publication_status_verified && record.verification.criterion_mapping_review_completed,
      mapping.reference_id);
    }
    assert.notEqual(mapping.role, 'NR', 'Candidate references are not adopted normative references');
  }
  assert.deepEqual(Object.keys(criterion.assessment.anchors), anchors[criterion.assessment.model], criterion.id);
  checkScoringStructure(criterion);
  const row = review.get(criterion.id);
  assert(row && ['confirmed-normative-defect', 'normative-ambiguity', 'guidance-deficiency',
    'intentional-design', 'assessment-execution-limitation', 'no-change-required'].includes(row.disposition), criterion.id);
  assert.equal(row.revision, criterion.revision, criterion.id + ' review revision');
  assert.equal(row.aggregation, criterion.configuration.aggregation, criterion.id + ' review aggregation');
  assert(row.reason?.trim(), criterion.id + ' missing review rationale');
  if (row.base_revision !== row.revision) assert(row.change?.trim(), criterion.id + ' missing change rationale');
  if (c.dimension === 'experience') {
    assert(criterion.evidence.verification_methods.includes('workflow-assessment'), criterion.id);
  }
}
for (const catalog of catalogs) {
  assert(!catalogIds.has(catalog.catalog_id), catalog.catalog_id);
  catalogIds.add(catalog.catalog_id);
  const dependencies = catalog.dependencies;
  const { taxonomy, gateCatalog, scenarioRegistry, claimRegistry } = domains.get(catalog.classification.domain);
  assert.equal(taxonomy.taxonomy_version, dependencies.taxonomy);
  assert.equal(taxonomy.standard_version, dependencies.standard);
  assert.equal(dependencies.schemas.criterion, '0.1.0', 'criterion schema revision bound to checkout');
  if (dependencies.security_gates) assert.equal(dependencies.security_gates, gateCatalog.catalog_version);
  if (dependencies.scenarios) assert.equal(dependencies.scenarios, scenarioRegistry.registry_version);
  if (dependencies.conformance_claims) assert.equal(dependencies.conformance_claims, claimRegistry?.registry_version);
  for (const [id, version] of Object.entries(dependencies.criterion_catalogs ?? {})) {
    assert.notEqual(id, catalog.catalog_id, 'Self dependency');
    assert.equal(catalogsById.get(id)?.catalog_version, version, id);
  }
  for (const [key, version] of Object.entries(dependencies.vocabulary)) assert.equal(vocab.get(key)?.version, version, key);
  assert.equal(catalog.status, 'draft');
  assert.equal(catalog.catalog_id, 'CAT-' + catalog.classification.subdomain.replace('.', '-'));
  assert.equal(catalog.classification.assessment_type, taxonomy.assessment_type);
  assert.equal(catalog.classification.domain, taxonomy.domain);
  const subdomain = subdomains.get(catalog.classification.subdomain);
  assert(subdomain, catalog.catalog_id);
  assert.equal(catalog.title, subdomain.title);
  assert.equal(catalog.status, subdomain.status);
  assert(!coveredSubdomains.has(subdomain.id), subdomain.id);
  coveredSubdomains.add(subdomain.id);
  const topics = new Set(subdomain.topics.map(topic => topic.key));
  assert.equal(topics.size, subdomain.topics.length, subdomain.id);
  for (const criterion of catalog.criteria) validateCriterion(criterion, catalog, subdomain, topics);
  assert.deepEqual(new Set(catalog.criteria.map(c => c.classification.topic)), topics, 'Topic coverage: ' + subdomain.id);
}
if (process.argv[3]) {
  const base = process.argv[3];
  for (const [relative, current] of records) {
    if (!criterionDirs.some(directory => relative.startsWith(directory + '/'))) continue;
    const oldPath = path.join(base, relative);
    if (!fs.existsSync(oldPath)) continue;
    const previous = parse(fs.readFileSync(oldPath, 'utf8'));
    const currentById = uniqueById(current.criteria, 'current criterion');
    for (const prior of previous.criteria) {
      const candidate = currentById.get(prior.id);
      if (candidate) checkRevision(prior, candidate);
    }
  }
}
assert.deepEqual(coveredSubdomains, new Set(subdomains.keys()), 'Auth Review Standard subdomain coverage');
assert.equal(subdomains.size, 39, 'Authored technical subdomains');
assert.equal([...subdomains.values()].reduce((total, subdomain) => total + subdomain.topics.length, 0),
  436, 'Authored technical taxonomy topics');
const topicInventories = new Map(['session-and-token-management', 'authorization', 'protocols-and-federation', 'infrastructure'].map(name =>
  [records.get('taxonomy/' + name + '.yaml').domain, read('criteria/' + name + '/coverage.md')]));
for (const catalog of catalogs.filter(item => topicInventories.has(item.classification.domain))) {
  const subdomain = subdomains.get(catalog.classification.subdomain);
  const inventory = topicInventories.get(catalog.classification.domain);
  assert(inventory.includes('## ' + subdomain.id + ' ' + subdomain.title), subdomain.id);
  for (const topic of subdomain.topics) {
    const inventoryRows = inventory.split(/\r?\n/).filter(line => line.startsWith('| ' + topic.key + ' |'));
    assert.equal(inventoryRows.length, 1, topic.key);
    const expectedIds = catalog.criteria.filter(criterion => criterion.classification.topic === topic.key)
      .map(criterion => criterion.id);
    const criterionCell = inventoryRows[0].split('|')[2];
    assert.deepEqual(criterionCell.match(/(?:STM|AZN|PFD|INF)-\d{2}-[CQE]-\d{3}/g), expectedIds, topic.key);
  }
  for (const criterion of catalog.criteria) {
    assert.equal(criterion.configuration?.aggregation, 'minimum-satisfaction', criterion.id);
  }
}

function checkPrerequisites(id, route = []) {
  assert(!route.includes(id), 'Circular criterion prerequisite: ' + [...route, id].join(' -> '));
  for (const prerequisite of criteria.get(id).relationships?.prerequisites ?? []) checkPrerequisites(prerequisite, [...route, id]);
}
for (const id of criteria.keys()) checkPrerequisites(id);
for (const { taxonomy, gateCatalog, scenarioRegistry } of domains.values()) {
  assert.equal(gateCatalog.standard_version, taxonomy.standard_version);
  if (gateCatalog.dependencies.scenarios) assert.equal(gateCatalog.dependencies.scenarios, scenarioRegistry.registry_version);
  for (const [category, version] of Object.entries(gateCatalog.dependencies.vocabulary)) {
    assert.equal(vocab.get(category)?.version, version, category);
  }
  for (const gate of gateCatalog.gates) {
    assert.equal(gate.status, 'draft');
    assert.match(gate.id, /^GATE-[A-Z0-9]+(?:-[A-Z0-9]+)*$/);
    assert(Number.isInteger(gate.revision) && gate.revision >= 1, gate.id);
    for (const field of ['description', 'failure_condition']) assert(gate[field]?.trim(), gate.id + ': ' + field);
    for (const field of ['minimum_failure_evidence', 'minimum_passage_evidence', 'verification_approaches']) {
      assert(gate.evidence?.[field]?.length, gate.id + ': ' + field);
      assert(gate.evidence[field].every(item => typeof item === 'string' && item.trim()), gate.id + ': ' + field);
    }
    for (const state of ['failed', 'undetermined']) assert(gate.security_conclusion?.[state]?.trim(), gate.id);
    assert.equal(new Set(gate.related_criteria).size, gate.related_criteria?.length, gate.id);
    checkExpression(gate.applicability.expression, gateCatalog.dependencies, taxonomy.domain);
    for (const key of gate.security_properties) resolve('SEC', key, gateCatalog.dependencies.vocabulary);
    for (const key of gate.threats) resolve('THR', key, gateCatalog.dependencies.vocabulary);
    for (const id of gate.related_criteria ?? []) {
      assert(criteria.get(id)?.security?.gate_conditions?.some(condition => condition.gate_id === gate.id), gate.id + ' -> ' + id);
    }
  }
}
console.log(Object.keys(schema).length, 'Draft 2020-12 schemas compiled;', records.size, 'YAML documents parsed;',
  catalogs.length, 'authored subdomain catalogs;', criteria.size, 'criteria;', gates.size, 'draft gates;', references.size, 'candidate reference records');
console.log('YAML by directory:', yamlCounts.join(', '));

// Evaluate only the expression forms exercised by the authored catalogs. Missing facts are unknown.
function evaluate(node, facts) {
  if (node.type) return facts[node.type + ':' + node.value] ?? null;
  if (node.universal) return true;
  if (node.not) {
    const value = evaluate(node.not, facts);
    return value === null ? null : !value;
  }
  const results = (node.all ?? node.any).map(child => evaluate(child, facts));
  if (node.all) return results.includes(false) ? false : results.includes(null) ? null : true;
  return results.includes(true) ? true : results.includes(null) ? null : false;
}
const synchronousWithdrawal = {
  'responsibility:identity-provisioning': false,
  'responsibility:identity-deprovisioning': true,
  'required-capability:identity-provisioning': false,
  'required-capability:identity-deprovisioning': true,
  'scenario:delayed-provisioning-delivery': false,
};
const asynchronousWithdrawal = {
  ...synchronousWithdrawal,
  'scenario:delayed-provisioning-delivery': true,
};
const finiteVerifier = {
  'responsibility:authenticator-verification': true,
  'scenario:finite-authenticator-validity': true,
  'required-capability:authenticator-renewal': false,
  'implemented-capability:authenticator-renewal': false,
};
const exposedVerifier = {
  'responsibility:authenticator-verification': true,
  'scenario:online-guessing-exposure': true,
  'required-capability:password-authentication': false,
};
const accessValidator = { 'responsibility:access-validation': true };
const bindingGate = {
  ...accessValidator,
  'scenario:prohibited-access-reuse': false,
  'scenario:sender-constraint-obligation': false,
  'scenario:ambient-cross-site-authority': false,
};
const decisionOnly = {
  'responsibility:authorization-decision': true,
  'responsibility:delegated-authorization-provider': false,
  'responsibility:authorization-enforcement': false,
  'responsibility:resource-access-control': false,
  'responsibility:protected-resource-operation': false,
  'responsibility:delegated-authorization-consumer': false,
  'responsibility:privileged-access-management': false,
};
const enforcementOnly = {
  ...decisionOnly,
  'responsibility:authorization-decision': false,
  'responsibility:authorization-enforcement': true,
};
const relyingParty = { 'responsibility:federation-relying-party': true, 'responsibility:federation-identity-provider': false };
const providerOnly = { 'responsibility:federation-relying-party': false, 'responsibility:federation-identity-provider': true };
const standardClaim = 'conformance-claim:oidc-core-errata2-code-flow-rp';
const oidcProfile = 'scenario:specification-requirement-conformance';
const deployedRuntime = { 'responsibility:deployment-management': true };
const storeOwner = { 'responsibility:persistent-state-management': true };
const distOwner = { 'responsibility:distributed-state-management': true };
const keyOwner = { 'responsibility:cryptographic-key-lifecycle-management': true };
const tests = [
  ['INF-01-Q-003', { ...deployedRuntime, 'scenario:deployment-configuration-validation': true, delivery: 'self-hosted' }, true],
  ['INF-01-Q-003', { 'responsibility:deployment-management': false, 'scenario:deployment-configuration-validation': true, delivery: 'embedded-library' }, false],
  ['INF-01-Q-003', deployedRuntime, null],
  ['INF-02-C-001', { 'required-capability:persistent-state-storage': true, 'implemented-capability:persistent-state-storage': false }, true],
  ['INF-02-C-001', { 'required-capability:persistent-state-storage': false, delivery: 'stateless' }, false],
  ['INF-02-Q-001', { ...storeOwner, 'scenario:security-state-representation': true, provider: 'external' }, true],
  ['INF-03-C-001', { 'required-capability:multi-instance-operation': true }, true],
  ['INF-03-C-001', { 'required-capability:multi-instance-operation': false, delivery: 'single-instance' }, false],
  ['INF-03-Q-010', { ...distOwner, 'scenario:network-partition-and-partial-failure-handling': true }, true],
  ['INF-04-C-001', { 'required-capability:horizontal-scaling': true, 'scenario:request-processing-capacity': false }, true],
  ['INF-04-Q-001', { ...deployedRuntime, 'scenario:request-processing-capacity': true }, true],
  ['INF-04-Q-001', { ...deployedRuntime, 'scenario:request-processing-capacity': false, 'required-capability:horizontal-scaling': true }, false],
  ['INF-06-Q-009', { ...keyOwner, 'scenario:key-expiration-and-retirement': true }, true],
  ['INF-06-Q-016', { ...keyOwner, 'scenario:post-quantum-cryptographic-readiness': false }, false],
  ['INF-06-Q-016', { ...keyOwner, 'scenario:post-quantum-cryptographic-readiness': true }, true],
  ['INF-06-Q-016', keyOwner, null],
  ['GATE-INF-STATE', { ...storeOwner, score: 4 }, true],
  ['GATE-INF-KEYS', { ...keyOwner, score: null }, true],

  ['PFD-02-Q-001', { ...providerOnly, 'scenario:identity-assertion-issuance': true }, true],
  ['PFD-02-Q-001', { ...relyingParty, 'scenario:identity-assertion-issuance': true }, false],
  ['PFD-02-Q-002', { ...relyingParty, 'scenario:identity-assertion-validation': true, protocol: 'proprietary' }, true],
  ['PFD-02-Q-002', { ...relyingParty, 'scenario:identity-assertion-validation': true, protocol: 'standardized' }, true],
  ['PFD-02-Q-002', { ...providerOnly, 'scenario:identity-assertion-validation': true }, false],
  ['PFD-02-C-003', { 'required-capability:federated-identity-consumption': true, 'implemented-capability:federated-identity-consumption': false }, true],
  ['PFD-07-Q-005', { ...relyingParty, [standardClaim]: false, [oidcProfile]: true }, true],
  ['PFD-07-Q-005', { ...relyingParty, [standardClaim]: true, [oidcProfile]: false }, true],
  ['PFD-07-Q-005', { ...relyingParty, [standardClaim]: false, [oidcProfile]: false }, false],
  ['PFD-07-Q-005', { ...relyingParty, [standardClaim]: false }, null],
  ['PFD-07-Q-005', { ...providerOnly, [standardClaim]: true }, false],
  ['GATE-PFD-ASSERTION', { ...providerOnly, score: 4 }, true],
  ['GATE-PFD-SIGNAL', { 'responsibility:security-signal-reception': true, score: null }, true],
  ['AZN-01-Q-001', { ...decisionOnly, subject: 'anonymous' }, true],
  ['AZN-01-Q-001', { ...decisionOnly, subject: 'authenticated' }, true],
  ['AZN-01-C-002', { 'scenario:permission-grouping': true, 'implemented-capability:role-based-access-control': false }, true],
  ['AZN-01-C-002', { 'scenario:permission-grouping': false }, false],
  ['AZN-02-C-001', { 'required-capability:authorization-policy-management': true, policy: 'code-defined' }, true],
  ['AZN-02-C-001', { 'required-capability:authorization-policy-management': true, policy: 'externally-managed' }, true],
  ['AZN-02-C-001', { 'required-capability:authorization-policy-management': true, 'implemented-capability:authorization-policy-management': false }, true],
  ['AZN-02-C-003', { 'required-capability:entitlement-revocation': true, 'implemented-capability:entitlement-revocation': false }, true],
  ['AZN-03-C-003', { 'required-capability:delegated-authorization-consumption': true, 'implemented-capability:delegated-authorization-consumption': false }, true],
  ['AZN-03-Q-002', { ...decisionOnly, 'implemented-capability:role-based-access-control': true }, true],
  ['AZN-03-Q-002', { ...decisionOnly, 'implemented-capability:attribute-based-access-control': true }, true],
  ['AZN-03-Q-002', enforcementOnly, false],
  ['AZN-03-Q-004', decisionOnly, false],
  ['AZN-03-Q-004', enforcementOnly, true],
  ['AZN-03-Q-005', { ...decisionOnly, 'responsibility:delegated-authorization-consumer': true, 'scenario:external-decision': true }, true],
  ['AZN-03-Q-005', { ...enforcementOnly, 'scenario:external-decision': false }, false],
  ['AZN-03-Q-007', { ...enforcementOnly, 'scenario:operation-restriction': true, 'scenario:object-restriction': false }, true],
  ['AZN-03-Q-008', { ...enforcementOnly, 'scenario:operation-restriction': true, 'scenario:object-restriction': false }, false],
  ['AZN-03-Q-008', { ...decisionOnly, 'scenario:object-restriction': true }, true],
  ['AZN-03-Q-012', { ...enforcementOnly, 'scenario:tenant-boundary': true, 'implemented-capability:role-based-access-control': false }, true],
  ['AZN-03-Q-012', { ...enforcementOnly, 'scenario:tenant-boundary': false }, false],
  ['AZN-03-Q-012', enforcementOnly, null],
  ['AZN-04-Q-010', { ...decisionOnly, 'scenario:chained-authority': true }, true],
  ['AZN-04-Q-010', { ...decisionOnly, 'scenario:chained-authority': false }, false],
  ['AZN-05-Q-008', { ...enforcementOnly, 'scenario:conditional-result': true }, true],
  ['AZN-05-Q-008', { ...decisionOnly, 'scenario:conditional-result': true }, false],
  ['AZN-06-Q-001', { ...decisionOnly, 'scenario:policy-authority-change': true, 'scenario:event-authority-change': false }, true],
  ['AZN-06-Q-004', { ...decisionOnly, 'scenario:policy-authority-change': true, 'scenario:event-authority-change': false }, false],
  ['AZN-06-Q-005', { ...enforcementOnly, 'scenario:decision-age': true }, true],
  ['AZN-06-Q-006', { ...enforcementOnly, 'scenario:cached-decisions': false, 'scenario:decision-age': true }, false],
  ['GATE-AZN-DECISION', { ...decisionOnly, score: 4, 'implemented-capability:authorization-policy-management': false }, true],
  ['GATE-AZN-DECISION', enforcementOnly, false],
  ['GATE-AZN-ENFORCEMENT', decisionOnly, false],
  ['GATE-AZN-ENFORCEMENT', { ...enforcementOnly, score: null, 'implemented-capability:role-based-access-control': false }, true],
  ['GATE-AZN-WITHDRAWAL', { ...enforcementOnly, 'scenario:policy-authority-change': true, 'scenario:event-authority-change': false }, true],
  ['GATE-AZN-DELEGATION', { ...decisionOnly, 'scenario:chained-authority': true }, true],
  ['STM-01-C-002', { 'required-capability:security-material-issuance': true, 'implemented-capability:security-material-issuance': false }, true],
  ['STM-02-C-001', { 'required-capability:security-material-validation': true, 'implemented-capability:security-material-validation': false }, true],
  ['STM-02-Q-002', { ...accessValidator, 'mechanism:self-contained-token': true }, true],
  ['STM-02-Q-002', { ...accessValidator, 'mechanism:reference-token': true }, true],
  ['STM-02-Q-002', { ...accessValidator, 'scenario:validation-dependency': true }, true],
  ['STM-02-Q-005', { ...accessValidator, 'scenario:finite-access-validity': true, 'implemented-capability:access-renewal': false }, true],
  ['STM-02-Q-005', { ...accessValidator }, null],
  ['STM-02-Q-009', { ...accessValidator, 'scenario:validation-dependency': true }, true],
  ['STM-02-Q-009', { ...accessValidator, 'scenario:validation-dependency': false }, false],
  ['STM-03-Q-006', { 'responsibility:access-renewal': true, 'scenario:access-assurance-information': true, 'implemented-capability:reauthentication': false }, true],
  ['STM-04-Q-004', { 'responsibility:access-invalidation': true, 'scenario:targeted-access-invalidation': true }, true],
  ['STM-04-Q-005', { 'responsibility:access-invalidation': true, 'scenario:access-invalidation-deadline': false }, false],
  ['STM-04-Q-005', { 'responsibility:access-invalidation': true, 'scenario:access-invalidation-deadline': true }, true],
  ['STM-04-Q-007', { 'responsibility:access-invalidation': true, 'scenario:distributed-access-invalidation': false }, false],
  ['STM-05-Q-002', { 'responsibility:access-context-management': true, 'scenario:device-associated-access': true }, true],
  ['STM-06-Q-011', { ...accessValidator, 'scenario:device-associated-access': true, 'scenario:sender-constraint-obligation': false }, false],
  ['STM-06-Q-011', { ...accessValidator, 'scenario:sender-constraint-obligation': true }, true],
  ['STM-06-Q-010', { ...accessValidator, 'scenario:prohibited-access-reuse': false, 'mechanism:bearer-token': true }, false],
  ['STM-06-Q-010', { ...accessValidator, 'scenario:prohibited-access-reuse': true }, true],
  ['STM-06-Q-012', { 'scenario:ambient-cross-site-authority': false, 'mechanism:cookie': true }, false],
  ['STM-06-Q-012', { 'scenario:ambient-cross-site-authority': true }, true],
  ['GATE-STM-VALIDITY', { ...accessValidator, 'scenario:validation-dependency': true, score: 4 }, true],
  ['GATE-STM-BOUNDARY', bindingGate, false],
  ['GATE-STM-BOUNDARY', { ...bindingGate, 'scenario:ambient-cross-site-authority': true }, true],
  ['GATE-STM-BOUNDARY', { ...bindingGate, 'scenario:sender-constraint-obligation': null }, null],
  ['GATE-STM-TERMINATION', { 'responsibility:access-validation': true, 'scenario:retained-access-withdrawal': true }, true],
  ['GATE-STM-TERMINATION', { 'responsibility:access-invalidation': false, 'responsibility:access-termination': false,
    'responsibility:access-validation': true, 'scenario:retained-access-withdrawal': false }, false],
  ['GATE-STM-TERMINATION', { 'responsibility:access-termination': true, 'scenario:retained-access-withdrawal': false }, true],
  ['ATH-02-Q-007', { 'implemented-capability:authenticator-revocation': true, 'required-capability:authenticator-revocation': false }, true],
  ['ATH-07-Q-006', { 'implemented-capability:adaptive-authentication': true, 'required-capability:adaptive-authentication': false }, true],
  ['ATH-02-Q-006', finiteVerifier, true],
  ['ATH-02-Q-006', { ...finiteVerifier, 'scenario:finite-authenticator-validity': false, 'required-capability:authenticator-renewal': true }, false],
  ['ATH-02-Q-006', { ...finiteVerifier, 'scenario:finite-authenticator-validity': null }, null],
  ['GATE-AUTHENTICATION-LIFECYCLE', finiteVerifier, true],
  ['ATH-06-Q-001', { ...exposedVerifier, 'required-capability:one-time-code-authentication': true }, true],
  ['ATH-06-Q-001', { ...exposedVerifier, 'required-capability:one-time-code-authentication': false }, true],
  ['ATH-06-Q-001', { ...exposedVerifier, 'scenario:online-guessing-exposure': false, 'required-capability:public-key-authentication': true }, false],
  ['ATH-06-Q-001', { ...exposedVerifier, 'scenario:online-guessing-exposure': null }, null],
  ['ATH-06-Q-012', { 'implemented-capability:authentication-lockout': true, 'required-capability:authentication-lockout': false }, true],
  ['ATH-06-Q-012', { 'implemented-capability:authentication-lockout': false, 'required-capability:authentication-lockout': true }, true],
  ['ATH-06-Q-012', { 'implemented-capability:authentication-lockout': false, 'required-capability:authentication-lockout': false }, false],
  ['ATH-06-Q-013', { 'implemented-capability:authentication-lockout': true, 'required-capability:authentication-unlock': false }, true],
  ['ATH-06-Q-013', { 'implemented-capability:authentication-lockout': false, 'required-capability:authentication-lockout': false }, false],
  ['ATH-06-Q-013', { 'implemented-capability:authentication-lockout': false }, null],
  ['GATE-AUTHENTICATION-EVIDENCE', { 'responsibility:authentication-abuse-protection': true }, true],
  ['ATH-06-Q-004', { 'scenario:concurrent-authentication-attempts': true, 'implemented-capability:authentication-attempt-restriction': true, 'required-capability:authentication-attempt-restriction': false }, true],

  ['ATH-01-C-001', { 'required-capability:password-authentication': true, 'implemented-capability:password-authentication': false }, true],
  ['ATH-01-C-001', { 'required-capability:password-authentication': false, 'implemented-capability:password-authentication': true }, false],
  ['ATH-01-C-005', { 'required-capability:non-human-authentication': true, 'required-capability:password-authentication': false }, true],
  ['ATH-01-C-005', { 'required-capability:non-human-authentication': false }, false],
  ['ATH-01-Q-006', { 'conformance-claim:webauthn-level-2-rp': true, 'mechanism:webauthn': false }, true],
  ['ATH-01-Q-006', { 'conformance-claim:webauthn-level-2-rp': false, 'mechanism:webauthn': true }, true],
  ['ATH-01-Q-006', { 'conformance-claim:webauthn-level-2-rp': false }, null],
  ['ATH-04-Q-001', { 'required-capability:authentication-assurance-enforcement': true, 'implemented-capability:authentication-assurance-enforcement': false }, true],
  ['GATE-AUTHENTICATION-EVIDENCE', { 'responsibility:authenticator-verification': true }, true],
  ['GATE-AUTHENTICATION-RECOVERY', { 'responsibility:authentication-recovery': false, 'implemented-capability:account-recovery': true }, false],
  ['GATE-AUTHENTICATION-RECOVERY', {}, null],
  ['GATE-AUTHENTICATION-RECOVERY', { 'responsibility:authentication-recovery': true, score: 4 }, true],
  ['ATH-03-Q-004', { 'responsibility:authentication-flow-management': true, 'scenario:concurrent-authentication-attempts': true }, true],
  ['ATH-03-Q-004', { 'responsibility:authentication-flow-management': true, 'scenario:concurrent-authentication-attempts': false }, false],

  ['GATE-IDENTITY-PROVISIONING', synchronousWithdrawal, true],
  ['GATE-IDENTITY-PROVISIONING', asynchronousWithdrawal, true],
  ['GATE-IDENTITY-PROVISIONING', {
    ...synchronousWithdrawal,
    'responsibility:identity-provisioning': true,
    'responsibility:identity-deprovisioning': false,
    'required-capability:identity-provisioning': true,
    'required-capability:identity-deprovisioning': false,
  }, true],
  ['GATE-IDENTITY-PROVISIONING', {
    ...synchronousWithdrawal,
    'responsibility:identity-deprovisioning': false,
  }, false],
  ['GATE-IDENTITY-PROVISIONING', {
    ...synchronousWithdrawal,
    'responsibility:identity-deprovisioning': null,
  }, null],
  ['GATE-IDENTITY-PROVISIONING', {
    ...synchronousWithdrawal,
    'required-capability:identity-deprovisioning': null,
  }, null],
  ['GATE-IDENTITY-PROVISIONING', {
    ...synchronousWithdrawal,
    'required-capability:identity-deprovisioning': false,
  }, false],
  ['IDN-06-Q-002', synchronousWithdrawal, false],
  ['IDN-06-Q-002', asynchronousWithdrawal, true],
  ['IDN-06-C-001', { 'required-capability:external-directory-integration': true, 'implemented-capability:external-directory-integration': false }, true],
  ['IDN-06-C-001', { 'required-capability:external-directory-integration': false, 'implemented-capability:external-directory-integration': true }, false],
  ['IDN-02-C-007', { 'required-capability:identity-update': true, 'scenario:independent-lifecycle-record-modification': false }, false],
  ['IDN-02-C-007', { 'required-capability:identity-update': true, 'scenario:independent-lifecycle-record-modification': true, 'implemented-capability:identity-update': false }, true],
  ['IDN-02-C-007', { 'required-capability:identity-update': false, 'scenario:independent-lifecycle-record-modification': true, 'implemented-capability:identity-update': true }, false],
  ['IDN-02-C-007', { 'required-capability:identity-update': true }, null],
  ['IDN-02-Q-003', { 'required-capability:identity-update': true, 'scenario:independent-lifecycle-record-modification': false }, true],
  ['IDN-02-Q-004', { 'required-capability:identity-update': true, 'scenario:independent-lifecycle-record-modification': false, 'scenario:concurrent-identity-updates': true }, true],
  ['IDN-02-Q-004', { 'required-capability:identity-update': true }, null],
  ['IDN-02-Q-004', { 'required-capability:identity-update': true, 'scenario:concurrent-identity-updates': false }, false],
  ['GATE-IDENTITY-PROOFING', { 'responsibility:identity-proofing': true, 'required-capability:identity-proofing': true, score: 4 }, true],
  ['GATE-IDENTITY-PROOFING', { 'responsibility:identity-proofing': false, 'responsibility:identity-enrollment': false, 'required-capability:identity-proofing': true }, false],
  ['GATE-IDENTITY-CONFUSION', { 'responsibility:identifier-management': true }, true],
  ['IDN-01-C-002', { 'required-capability:non-human-identity-representation': true, 'implemented-capability:non-human-identity-representation': false }, true],
  ['IDN-01-C-002', { 'required-capability:non-human-identity-representation': false, 'implemented-capability:non-human-identity-representation': false }, false],
  ['IDN-01-E-003', { 'responsibility:external-identity-reference-consumer-support': true, 'implemented-capability:external-identity-referencing': true }, true],
  ['IDN-01-C-004', { 'required-capability:stable-identity-identification': true, 'implemented-capability:stable-identity-identification': false }, true],
  ['IDN-01-C-005', { 'required-capability:external-identity-referencing': true, 'implemented-capability:external-identity-referencing': false }, true],
  ['IDN-01-Q-001', { 'responsibility:non-human-subject-attribution': false, 'implemented-capability:non-human-identity-representation': true }, false],
  ['IDN-01-Q-001', { 'responsibility:non-human-subject-attribution': true, 'implemented-capability:non-human-identity-representation': false }, true],
  ['IDN-01-Q-001', { 'implemented-capability:non-human-identity-representation': true }, null],
  ['IDN-01-E-001', { 'responsibility:identity-representation-consumer-support': false, 'implemented-capability:identity-representation': true }, false],
  ['IDN-01-E-001', { 'responsibility:identity-representation-consumer-support': true, 'implemented-capability:identity-representation': true }, true],
  ['IDN-01-E-002', { 'responsibility:identity-reference-consumer-support': true, 'implemented-capability:stable-identity-identification': false }, false],
  ['IDN-01-E-003', { 'responsibility:external-identity-reference-consumer-support': true, 'implemented-capability:external-identity-referencing': false }, false],
  ['IDN-01-Q-003', { 'responsibility:identity-identification': true, 'required-capability:stable-identity-identification': true, 'implemented-capability:stable-identity-identification': false }, true],
  ['IDN-01-Q-007', { 'responsibility:external-identity-reference-management': true, 'required-capability:external-identity-referencing': false, 'implemented-capability:external-identity-referencing': false }, false],
  ['IDN-01-Q-008', { 'responsibility:external-identity-reference-management': true, 'responsibility:identity-linking': true, 'implemented-capability:identity-linking': false }, true],
  ['GATE-IDENTITY-CONFUSION', { 'responsibility:external-identity-reference-management': true, score: 4 }, true],
  ['GATE-IDENTITY-LINKING', { 'responsibility:identity-linking': true, score: 0 }, true],
  ['GATE-IDENTITY-LINKING', { 'responsibility:identity-linking': true, score: 4 }, true],
  ['GATE-IDENTITY-LINKING', { 'responsibility:identity-linking': false, score: 0 }, false],
  ['GATE-IDENTITY-LINKING', { score: 4 }, null],
];
for (const [id, facts, expected] of tests) {
  const record = criteria.get(id) ?? gates.get(id);
  assert.equal(evaluate(record.applicability.expression, facts), expected, id + ' ' + JSON.stringify(facts));
}
assert.throws(() => checkExpression({ any: [{ type: 'responsibility', value: 'identity-linking' }] }));
assert.throws(() => checkExpression({ type: 'score', value: '4' }));
assert.throws(() => checkExpression({ type: 'responsibility', value: 'unknown-key' }));
assert.throws(() => checkExpression({ type: 'scenario', value: 'unregistered-scenario' }, { scenarios: domains.get('IDN').scenarioRegistry.registry_version }), /Unresolved scenario/);
assert.throws(() => checkExpression({ type: 'scenario', value: 'concurrent-identity-updates' }, {}), /Scenario registry dependency/);
assert.throws(() => uniqueById([{ id: 'duplicate' }, { id: 'duplicate' }], 'criterion'), /Duplicate criterion/);
const alias = criteria.get('IDN-04-Q-007');
const aliasCatalog = owners.get(alias.id);
const brokenDependency = structuredClone(aliasCatalog);
delete brokenDependency.dependencies.criterion_catalogs;
assert.throws(() => validateCriterion(alias, brokenDependency, subdomains.get('IDN.04'),
  new Set([alias.classification.topic])), /IDN-04-Q-007 -> IDN-01-Q-006/);
const invalidConfiguration = structuredClone(alias);
invalidConfiguration.configuration.aggregation = 'single-instance';
const validateCriterionSchema = ajv.getSchema(expressionSchema);
assert(!validateCriterionSchema(invalidConfiguration), 'Reject single-instance aggregation across configurations');
assert.throws(() => checkExpression({ type: 'conformance-claim', value: 'webauthn-level-2-rp' }, {}, 'ATH'), /Conformance claim registry dependency/);
assert.throws(() => checkExpression({ type: 'scenario', value: 'concurrent-identity-updates' }, { scenarios: domains.get('ATH').scenarioRegistry.registry_version }, 'ATH'), /Unresolved scenario/);
const completion = criteria.get('ATH-03-Q-001');
const completionCatalog = structuredClone(owners.get(completion.id));
delete completionCatalog.dependencies.criterion_catalogs;
assert.throws(() => validateCriterion(completion, completionCatalog, subdomains.get('ATH.03'),
  new Set([completion.classification.topic])), /ATH-03-Q-001 -> IDN-01-Q-006/);
console.log(tests.length, 'applicability cases and 11 negative validation cases passed');

for (const criterion of pilot.criteria.filter(item => item.classification.dimension === 'experience')) {
  assert.equal(criterion.assessment.model, 'binary', criterion.id);
  assert(criterion.evidence.verification_methods.includes('workflow-assessment'), criterion.id);
}

const validateSuite = ajv.getSchema(schema['test-vector-suite'].$id ?? 'test-vector-suite.schema.json');
const numericalSuite = parse(read('test-vectors/scoring/standard-assessment.yaml'));
const instanceSuite = parse(read('test-vectors/scoring/known-minimum.yaml'));
const evidenceSuites = ['standard-assessment', 'session-and-token-management', 'authorization', 'protocols-and-federation', 'infrastructure'].map(name =>
  parse(read('test-vectors/criteria/' + name + '.yaml')));
for (const suite of [numericalSuite, instanceSuite, ...evidenceSuites]) {
  assert(validateSuite(suite), ajv.errorsText(validateSuite.errors));
  assert.equal(new Set(suite.vectors.map(vector => vector.id)).size, suite.vectors.length);
}
const evidenceVectors = evidenceSuites.flatMap(suite => suite.vectors);
for (const vector of evidenceVectors) {
  assert(criteria.has(vector.input.criterion) || gates.has(vector.input.criterion), vector.id);
  for (const related of vector.input.related_criteria ?? []) assert(criteria.has(related), vector.id + ' related criterion');
}

// Test-only hierarchy evaluator. Fixtures declare sibling weights and atomic
// outcomes. It exercises the governing propagation without importing a scorer.
const dimensionWeights = { capability: 35, quality: 45, experience: 20 };
const relativeWeight = node => Object.hasOwn(node, 'weight')
  ? node.weight
  : (node.dimension ? dimensionWeights[node.dimension] : 1);
const leaves = nodes => nodes.flatMap(node => node.children ? leaves(node.children) : [node]);
const sum = values => values.reduce((total, value) => total + value, 0);
const display = value => value === null ? null : Number(value.toFixed(9));

function validateWeights(nodes) {
  for (const node of nodes) {
    const weight = relativeWeight(node);
    if (!Number.isFinite(weight) || weight <= 0) throw new RangeError('invalid-relative-weight');
    if (node.children) validateWeights(node.children);
  }
}

function applicableLeaves(nodes, included) {
  const satisfiesScope = node => node.applicability !== 'not-applicable'
    && (node.applicability !== 'undetermined' || included.includes(node.id));
  const active = nodes.flatMap(node => {
    if (!satisfiesScope(node)) return [];
    if (!node.children) return [{ node, below: null }];
    const below = applicableLeaves(node.children, included);
    return below.length ? [{ node, below }] : [];
  });
  if (!active.length) return [];
  const denominator = sum(active.map(({ node }) => relativeWeight(node)));
  if (!Number.isFinite(denominator) || denominator <= 0) throw new RangeError('invalid-weight-denominator');
  return active.flatMap(({ node, below }) => {
    const weight = relativeWeight(node) / denominator;
    return below
      ? below.map(row => ({ ...row, weight: weight * row.weight, areas: [...(node.areas ?? []), ...row.areas] }))
      : [{ id: node.id, weight, areas: node.areas ?? [], score: node.score ?? null,
        critical: node.critical ?? false, verificationComplete: node.verification_complete ?? true,
        requiredVerificationOutstanding: node.required_verification_outstanding ?? false }];
  });
}

function summarize(rows) {
  const scored = rows.filter(row => row.score !== null);
  const verifiedWeight = sum(scored.map(row => row.weight));
  const contribution = sum(scored.map(row => row.weight * row.score * 25));
  const unassignedWeight = sum(rows.filter(row => row.score === null).map(row => row.weight));
  return {
    observed: verifiedWeight > 0 ? contribution / verifiedWeight : null,
    weighted: rows.length ? verifiedWeight * 100 : null,
    count: rows.length ? scored.length * 100 / rows.length : null,
    bounds: rows.length ? [contribution, contribution + unassignedWeight * 100] : null,
  };
}

function reportingResult(input) {
  const { hierarchy, gate, scenarios, material_conflict: materialConflict } = input;
  validateWeights(hierarchy);
  const candidates = leaves(hierarchy);
  const unresolved = candidates.filter(node => node.applicability === 'undetermined').length;
  const rows = applicableLeaves(hierarchy, []);
  const confirmed = summarize(rows);
  const areas = [...new Set(rows.flatMap(row => row.areas))];
  const coverageByArea = areas.map(area => {
    const group = rows.filter(row => row.areas.includes(area));
    return [area, sum(group.filter(row => row.score !== null).map(row => row.weight)) / sum(group.map(row => row.weight))];
  });
  const qualified = confirmed.weighted >= 90 && confirmed.count >= 80
    && coverageByArea.every(([, coverage]) => coverage >= 0.75)
    && unresolved === 0 && rows.every(row => !row.critical || (row.score !== null && row.verificationComplete))
    && rows.every(row => !row.requiredVerificationOutstanding) && !materialConflict;
  let status = 'unavailable';
  if (!rows.length && !unresolved) status = 'not-applicable';
  if (confirmed.observed !== null) {
    status = qualified ? (rows.every(row => row.score !== null && row.verificationComplete) ? 'complete' : 'qualified') : 'provisional';
  }

  let bounds = confirmed.bounds;
  let boundsScope = unresolved ? 'confirmed-applicable' : 'complete-scope';
  if (unresolved && scenarios?.complete) {
    const ranges = scenarios.included.map(included => summarize(applicableLeaves(hierarchy, included)).bounds).filter(Boolean);
    bounds = ranges.length ? [Math.min(...ranges.map(range => range[0])), Math.max(...ranges.map(range => range[1]))] : null;
    boundsScope = 'complete-scenario-envelope';
  }
  return {
    status,
    observed: display(confirmed.observed),
    weighted: display(confirmed.weighted),
    count: display(confirmed.count),
    bounds: bounds?.map(display) ?? null,
    bounds_scope: bounds ? boundsScope : null,
    conditional: confirmed.observed !== null && unresolved > 0,
    missing_areas: coverageByArea.filter(([, coverage]) => coverage === 0).map(([area]) => area),
    gate,
  };
}

for (const vector of numericalSuite.vectors) {
  const { views = {}, ...input } = vector.input;
  if (vector.expected.error) {
    assert.throws(() => reportingResult(input), { message: vector.expected.error }, vector.id);
    continue;
  }
  const result = reportingResult(input);
  for (const [name, view] of Object.entries(views)) {
    (result.views ??= {})[name] = reportingResult({ hierarchy: view, gate: input.gate });
  }
  assert.deepEqual(result, vector.expected, vector.id);
}
console.log(numericalSuite.vectors.length, 'hierarchical numerical reporting vectors executed;',
  evidenceVectors.length, 'semantic vectors structurally validated');




// Test-only bounds for independently admissible instance intervals on the 0–4 scale.
function minimumResult(instances) {
  const candidates = instances.filter(instance => instance.applicability !== 'not-applicable');
  const unresolved = candidates.filter(instance => instance.applicability === 'undetermined').length;
  const confirmed = candidates.filter(instance => instance.applicability === 'applicable');
  const establishedScore = instance => instance.material_conflict ? null : instance.score ?? null;
  const lower = Math.min(...candidates.map(instance => establishedScore(instance) ?? instance.lower ?? 0));
  const upper = Math.min(4, ...confirmed.map(instance => establishedScore(instance) ?? instance.upper ?? 4));
  return {
    score: confirmed.length && lower === upper ? lower : null,
    bounds: candidates.length ? [lower, upper] : null,
    verification_complete: confirmed.length > 0 && unresolved === 0 &&
      confirmed.every(instance => instance.verified && establishedScore(instance) !== null),
    unresolved,
  };
}

for (const { id, input, expected } of instanceSuite.vectors) {
  assert.deepEqual(minimumResult(input.instances), expected, id);
}
console.log(instanceSuite.vectors.length, 'known-minimum numerical cases passed');

// Synthetic decision-contract fixtures. The selected classes are supplied by a reviewer;
// this check cannot decide whether two real providers are equivalent or evidence is sufficient.
const verifiedInstance = score => ({ applicability: 'applicable', score, verified: true });
const scopedProvider = verifiedInstance(4);
const distinctProvider = verifiedInstance(0);
const unexaminedProvider = { applicability: 'undetermined' };
const instanceResult = (model, instances) => {
  if (model === 'minimum-satisfaction') return minimumResult(instances).score;
  if (model === 'separate-results') return null;
  if (model === 'single-instance') assert.equal(instances.length, 1);
  const [instance] = instances;
  return instances.length === 1 && instance.applicability === 'applicable' && !instance.material_conflict
    ? instance.score ?? null : null;
};
assert.equal(instanceResult('single-instance', [scopedProvider]), 4);
assert.throws(() => instanceResult('single-instance', [scopedProvider, distinctProvider]));
// Both front ends normalize to the same path for this property. The worksheet retains both members.
const equivalentClass = { members: ['front-end-a', 'front-end-b'], representative: scopedProvider };
assert.equal(equivalentClass.members.length, 2);
assert.equal(instanceResult(undefined, [equivalentClass.representative]), 4);
assert.equal(instanceResult(undefined, [scopedProvider, distinctProvider]), null);
assert.equal(instanceResult(undefined, [scopedProvider, scopedProvider]), null);
assert.equal(instanceResult('minimum-satisfaction', [scopedProvider, distinctProvider]), 0);
assert.equal(instanceResult('minimum-satisfaction', [distinctProvider, unexaminedProvider]), 0);
assert.equal(minimumResult([distinctProvider, unexaminedProvider]).verification_complete, false);
assert.equal(instanceResult('minimum-satisfaction', [scopedProvider, unexaminedProvider]), null);
const separate = [scopedProvider, distinctProvider];
assert.equal(instanceResult('separate-results', separate), null);
assert.deepEqual(separate.map(instance => instance.score), [4, 0]);
const disposition = criteria.get('IDN-02-E-001');
const dispositionModel = disposition.configuration.aggregation;
assert.equal(instanceResult(dispositionModel, [verifiedInstance(2), verifiedInstance(4)]), 2);
assert.equal(instanceResult(dispositionModel, [verifiedInstance(2), unexaminedProvider]), null);
assert.equal(instanceResult(dispositionModel, [verifiedInstance(0), unexaminedProvider]), 0);
assert.equal(minimumResult([verifiedInstance(0), unexaminedProvider]).verification_complete, false);
const missingModel = structuredClone(disposition);
delete missingModel.configuration.aggregation;
assert.throws(() => checkScoringStructure(missingModel), /missing explicit aggregation/);
missingModel.configuration.aggregation = 'mean';
assert.throws(() => checkScoringStructure(missingModel), /invalid aggregation/);
const duplicateAnchor = structuredClone(disposition);
duplicateAnchor.assessment.anchors[0] = duplicateAnchor.assessment.anchors[4];
assert.throws(() => checkScoringStructure(duplicateAnchor), /duplicate or empty anchors/);
const badReference = structuredClone(disposition);
badReference.evidence.minimum_evidence += ' See IDN-99-C-999.';
assert.throws(() => checkScoringStructure(badReference), /unsupported criterion reference/);
const changedCriterion = structuredClone(disposition);
changedCriterion.requirement += ' Additional behavior.';
assert.throws(() => checkRevision(disposition, changedCriterion), /inconsistent revision/);
changedCriterion.revision += 1;
assert(checkRevision(disposition, changedCriterion));
assert.throws(() => checkRevision(disposition, { ...disposition, revision: disposition.revision + 1 }), /inconsistent revision/);
console.log('Instance selection, disposition aggregation, validation and revision cases passed');

const knownZero = minimumResult(instanceSuite.vectors[0].input.instances);
const incompleteCritical = { score: knownZero.score, critical: true,
  verification_complete: knownZero.verification_complete, required_verification_outstanding: true };
assert.deepEqual(reportingResult({ hierarchy: [incompleteCritical], gate: 'undetermined' }), {
  status: 'provisional', observed: 0, weighted: 100, count: 100, bounds: [0, 0],
  bounds_scope: 'complete-scope', conditional: false, missing_areas: [], gate: 'undetermined',
});

const partialHierarchy = [
  { dimension: 'capability', children: [{ score: 4 }] },
  { dimension: 'quality', children: [incompleteCritical] },
  { dimension: 'experience', children: [{}, {}, { id: 'unresolved-experience', applicability: 'undetermined' }] },
];
const scopedResult = reportingResult({ hierarchy: partialHierarchy, gate: 'undetermined' });
assert.deepEqual(scopedResult, {
  status: 'provisional', observed: 43.75, weighted: 80, count: 50, bounds: [35, 55],
  bounds_scope: 'confirmed-applicable', conditional: true, missing_areas: [], gate: 'undetermined',
});
const report = read('assessment/standard-assessment.md');
const scorecard = report.slice(report.indexOf('## Report'));
assert.match(scorecard, /^## Report\r?\n\r?\n### Assessment Scorecard/);
assert(scorecard.includes('**Overall ARS Score: XX.X / 100**'));
assert(scorecard.includes('**Scoped ARS Score: XX.X / 100**'));
assert(scorecard.includes('**Scoped ARS Score: ' + scopedResult.observed.toFixed(1) + ' / 100**'));
console.log('2 additional numerical reporting cases and the worked Scoped ARS Scorecard passed');

const coreScorecard = report.slice(report.indexOf('### Core Technical Assessment scope'),
  report.indexOf('### Worked scorecard')).replace(/\s+/g, ' ');
assert(coreScorecard.includes('**Scoped ARS Score: XX.X / 100**'));
for (const label of ['Identity', 'Authentication', 'Session & Token Management', 'Authorization',
  'Protocols & Federation', 'Infrastructure', 'Product Assessment']) assert(coreScorecard.includes(label), label);

const policyOperations = criteria.get('AZN-02-C-001').assessment;
assert.equal(policyOperations.model, 'ternary');
assert.match(policyOperations.anchors[0], /none of the independently required/);
assert.match(policyOperations.anchors[2], /at least one required lifecycle operation and lacks at least one other/);
assert.match(policyOperations.anchors[4], /every required lifecycle operation/);
const diagnosticSteps = criteria.get('AZN-03-E-001').assessment;
assert.equal(diagnosticSteps.model, 'ordinal');
for (const [score, anchor] of Object.entries(diagnosticSteps.anchors)) {
  assert(anchor.includes('completes ' + score + ' of these four'));
}
console.log('Core Technical Assessment scope and two partial-satisfaction anchor sets passed');

const fullTechnicalFixture = numericalSuite.vectors.find(vector => vector.id === 'TV-SCR-622');
const technicalScore = reportingResult(fullTechnicalFixture.input);
assert.equal(fullTechnicalFixture.input.hierarchy.length, 6);
assert(report.includes('**Technical Assessment Score: ' + technicalScore.observed.toFixed(1) + ' / 100**'));
assert.equal(technicalScore.status, 'provisional');
assert.equal(technicalScore.gate, 'failed');
const keyTask = criteria.get('INF-06-E-001').assessment;
assert.equal(keyTask.model, 'ordinal');
for (const [score, anchor] of Object.entries(keyTask.anchors)) {
  assert(anchor.includes('completes ' + score + ' of the four specified actions'));
}
console.log('Six-domain Technical Assessment scorecard and key transition anchors passed');

// Exercise the portable handoff with the existing numerical evaluator.
const modular = JSON.parse(read('assessment/examples/modular-assessment.json'));
const validateModular = ajv.getSchema('modular-assessment.schema.json');

function mergeRecords(target, incoming) {
  for (const record of incoming ?? []) {
    if (target.has(record.id)) assert.deepEqual(target.get(record.id), record, 'conflicting record');
    else target.set(record.id, record);
  }
}

// The context contract sorts object keys recursively and preserves array order.
function canonicalContext(value) {
  if (Array.isArray(value)) return '[' + value.map(canonicalContext).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(key =>
      JSON.stringify(key) + ':' + canonicalContext(value[key])).join(',') + '}';
  }
  return JSON.stringify(value);
}

function digest(bytes) {
  return 'sha256:' + createHash('sha256').update(bytes).digest('hex');
}

function contextDigest({ id, ...content }) {
  return digest(canonicalContext(content));
}

function mergeFact(facts, fact) {
  const previous = facts.get(fact.id);
  if (!previous || (previous.state === 'unknown' && fact.state !== 'unknown')) {
    facts.set(fact.id, fact);
  } else if (fact.state !== 'unknown' || previous.state === 'unknown') {
    assert.equal(fact.state, previous.state, 'conflicting resolved facts');
    assert.equal(fact.condition, previous.condition, 'conflicting fact conditions');
    facts.set(fact.id, {
      ...fact, evidence: [...new Set([...previous.evidence, ...fact.evidence])].sort(),
    });
  }
}

// Structural and decision-consistency checks. A reviewer still verifies evidence and anchors.
function consolidate(bundle, { revision, expectedCandidates, evaluateOutcome, attachments = new Map() } = {}) {
  assert(validateModular(bundle), ajv.errorsText(validateModular.errors));
  const { context, checkpoints } = bundle;
  assert.equal(context.id, contextDigest(context), 'invalid context digest');
  if (revision) assert.equal(context.standardRevision, revision, 'incompatible catalog revision');
  if (expectedCandidates) {
    const ordered = manifest => Object.entries(manifest).sort().map(([domain, ids]) => [domain, [...ids].sort()]);
    assert.deepEqual(ordered(context.candidates), ordered(expectedCandidates), 'scope manifest mismatch');
  }
  const current = new Map();
  const outcomes = new Map();
  const evidence = new Map();
  const facts = new Map();
  mergeRecords(evidence, context.evidence);
  for (const checkpoint of checkpoints) {
    const { domain } = checkpoint;
    assert.equal(checkpoint.context, context.id, 'incompatible context');
    assert(Object.hasOwn(context.candidates, domain), 'out-of-scope domain');
    if (current.has(domain)) {
      assert.deepEqual(checkpoint, current.get(domain), 'conflicting checkpoint');
      continue;
    }
    current.set(domain, checkpoint);
    mergeRecords(evidence, checkpoint.evidence);
    for (const outcome of checkpoint.outcomes) {
      assert(context.candidates[domain].includes(outcome.criterion), 'out-of-scope criterion');
      assert(!outcomes.has(outcome.criterion), 'duplicate outcome');
      outcomes.set(outcome.criterion, outcome);
    }
  }
  const claims = [...(context.facts ?? []), ...[...current.values()].flatMap(domain => domain.facts ?? [])];
  for (const record of [...outcomes.values(), ...claims]) {
    for (const id of record.evidence ?? []) assert(evidence.has(id), 'missing evidence');
  }
  for (const fact of claims) mergeFact(facts, fact);
  for (const record of outcomes.values()) {
    for (const id of record.facts ?? []) assert(facts.has(id), 'missing fact');
    if (record.applicability === 'not-applicable' && !record.evidence?.length) {
      assert(record.facts.some(id => facts.get(id).state !== 'unknown'), 'exclusion rests on unknown facts');
    }
    if (record.record) {
      assert(attachments.has(record.record), 'missing assessment record');
      assert.equal(digest(attachments.get(record.record)), record.record, 'invalid assessment record digest');
    }
    if (evaluateOutcome) evaluateOutcome(record, facts);
  }

  const candidates = Object.values(context.candidates).flat();
  assert.equal(new Set(candidates).size, candidates.length, 'duplicate candidate');
  return { outcomes, facts };
}

function demoHierarchy(bundle) {
  const { outcomes } = consolidate(bundle);
  return Object.keys(bundle.context.candidates).sort().map(domain => ({
    id: domain,
    children: [...bundle.context.candidates[domain]].sort().map(id => ({
      id,
      weight: id === 'DEMO-ENFORCE' ? 2 : 1,
      applicability: outcomes.get(id)?.applicability ?? 'undetermined',
      score: outcomes.get(id)?.score ?? null,
    })),
  }));
}

const modularHierarchy = demoHierarchy(modular);
const modularReport = hierarchy => reportingResult({ hierarchy });
const consolidated = modularReport(modularHierarchy);
assert.equal(consolidated.observed, 71.428571429);
assert.equal(consolidated.weighted, 87.5);
assert.equal(consolidated.count, 75);
assert.deepEqual(consolidated.bounds, [62.5, 75]);
assert.equal(consolidated.status, 'provisional');
assert.equal(consolidated.conditional, true);
const [, authorization] = modular.checkpoints;
assert.deepEqual(demoHierarchy({ ...modular, checkpoints: [...modular.checkpoints].reverse() }), modularHierarchy);
assert.deepEqual(demoHierarchy({ ...modular, checkpoints: [...modular.checkpoints, authorization] }), modularHierarchy);

const interrupted = structuredClone(modular);
const checkpoint = interrupted.checkpoints[1];
const [write, enforcement, audit] = checkpoint.outcomes.splice(0);
checkpoint.outcomes.push(write);
assert.equal(modularReport(demoHierarchy(interrupted)).observed, 100);
checkpoint.outcomes.push(enforcement, audit);
assert.deepEqual(demoHierarchy(JSON.parse(JSON.stringify(interrupted))), modularHierarchy);
const missing = demoHierarchy({ ...modular, checkpoints: modular.checkpoints.slice(0, 1) });
assert.equal(modularReport(missing).conditional, true);
assert.equal(modularReport([missing[0]]).status, 'unavailable');
assert.equal(modularReport(demoHierarchy({ ...modular, checkpoints: [] })).observed, null);
assert.equal(modularReport([[...modularHierarchy[1].children].find(row =>
  row.applicability === 'not-applicable')]).status, 'not-applicable');
assert.equal(modularReport([modularHierarchy[0].children.find(row =>
  row.id === 'DEMO-AUDIT')]).weighted, 0);
assert.equal(modularReport([modularHierarchy[0].children.find(row =>
  row.id === 'DEMO-ENFORCE')]).observed, 0);

function rejectsModular(change, expected) {
  const changed = structuredClone(modular);
  change(changed);
  assert.throws(() => consolidate(changed), expected);
}
rejectsModular(bundle => { bundle.checkpoints[0].context = digest('other-revision'); }, /incompatible context/);
rejectsModular(bundle => { bundle.checkpoints.push({ ...authorization, status: 'submitted' }); }, /conflicting checkpoint/);
rejectsModular(bundle => {
  bundle.checkpoints[0].outcomes.push({ ...bundle.checkpoints[0].outcomes[0], score: 2, reason: 'Duplicate fixture.' });
}, /duplicate outcome/);
rejectsModular(bundle => { bundle.checkpoints[0].outcomes[0].evidence = ['missing']; }, /missing evidence/);
rejectsModular(bundle => { bundle.checkpoints[0].facts = [{ ...bundle.context.facts[0], state: 'present' }]; }, /conflicting resolved facts/);
rejectsModular(bundle => { bundle.checkpoints[0].outcomes[1].score = 4; }, /equal to one of the allowed values/);
console.log('Modular checkpoint, replay, conflict and partial reporting cases passed');

function predicateKeys(expression) {
  if (expression.type) return [expression.type + ':' + expression.value];
  if (expression.universal) return [];
  if (expression.not) return predicateKeys(expression.not);
  return (expression.all ?? expression.any).flatMap(predicateKeys);
}

function catalogApplicability(criterion, store, keys) {
  const values = Object.fromEntries(keys.map(key => [key,
    store.get(key)?.state === 'present' ? true : store.get(key)?.state === 'absent' ? false : null,
  ]));
  const applies = evaluate(criterion.applicability.expression, values);
  return applies === null ? 'undetermined' : applies ? 'applicable' : 'not-applicable';
}

const revisionInputs = [...records.keys()].filter(file =>
  file.startsWith('criteria/') || file.startsWith('taxonomy/'));
revisionInputs.push('standard/applicability.md', 'standard/scoring.md', 'standard/dimensions.md');
const catalogRevision = digest(canonicalContext(Object.fromEntries(revisionInputs.map(file => [file, read(file)]))));
const fullScope = Object.fromEntries([...domains.keys()].sort().map(domain => [domain, [...criteria.values()]
  .filter(criterion => criterion.classification.domain === domain).map(criterion => criterion.id).sort()]));
const factKeys = new Set([...criteria.values()].flatMap(criterion => predicateKeys(criterion.applicability.expression)));
const absentKey = 'required-capability:human-identity-representation';
assert(factKeys.has(absentKey));
const scopeEvidence = { id: 'scope', type: 'EVD.05', source: 'fixture:scope',
  observation: 'Synthetic truth assignments for applicability regression only.' };
const anchorEvidence = { id: 'anchor', type: 'EVD.04', source: 'fixture:anchors',
  observation: 'Synthetic anchor inputs for scoring propagation only.' };
const catalogContext = {
  standardRevision: catalogRevision,
  product: { name: 'Catalog integration fixture', release: '1', revision: 'fixture:1' },
  scope: 'Every criterion in all six technical domains of the pinned catalog, one mode.',
  profiles: [],
  candidates: structuredClone(fullScope),
  evidence: [scopeEvidence, anchorEvidence],
  facts: [...factKeys].sort().map(id => ({ id, state: id === absentKey ? 'absent' : 'present', evidence: ['scope'] })),
};
catalogContext.id = contextDigest(catalogContext);
const catalogFacts = new Map(catalogContext.facts.map(fact => [fact.id, fact]));
const catalogCheckpoints = Object.entries(fullScope).map(([domain, ids]) => ({
  context: catalogContext.id,
  domain,
  status: 'submitted',
  outcomes: ids.map(id => {
    const criterion = criteria.get(id);
    const facts = [...new Set(predicateKeys(criterion.applicability.expression))];
    const applicability = catalogApplicability(criterion, catalogFacts, facts);
    const outcome = { criterion: id, applicability, facts };
    if (applicability === 'not-applicable') return { ...outcome, reason: 'False catalog expression in fixture scope.' };
    assert.equal(applicability, 'applicable');
    if (criterion.classification.dimension === 'quality') {
      if (domain === 'AZN') return { ...outcome, reason: 'Fixture leaves this applicable dimension unscored.' };
      return { ...outcome, score: 0, reason: 'Fixture uses the minimum anchor.', evidence: ['anchor'] };
    }
    return { ...outcome, score: 4, evidence: ['anchor'] };
  }),
}));
const catalogBundle = { format: 1, context: catalogContext, checkpoints: catalogCheckpoints };
const catalogContract = {
  revision: catalogRevision,
  expectedCandidates: fullScope,
  evaluateOutcome(outcome, factStore) {
    const criterion = criteria.get(outcome.criterion);
    const decision = catalogApplicability(criterion, factStore, outcome.facts ?? []);
    assert.equal(outcome.applicability, decision, 'applicability requires revalidation');
    if (outcome.score !== undefined && !outcome.record) {
      assert(Object.hasOwn(criterion.assessment.anchors, outcome.score), 'unsupported atomic anchor');
    }
  },
};

// Build the standard hierarchy from pinned classification, then use the existing scorer.
// Omissions are retained as unresolved leaves. Equal sibling defaults and dimension
// factors come from the scorer already exercised by the normative numerical vectors.
function technicalHierarchy(bundle) {
  const { outcomes } = consolidate(bundle, catalogContract);
  const group = (ids, key, children) => Object.entries(Object.groupBy(ids, id => criteria.get(id).classification[key]))
    .sort().map(([name, members]) => ({ id: name, children: children(members) }));
  return Object.entries(fullScope).map(([domain, ids]) => ({
    id: domain,
    children: group(ids, 'dimension', dimension => group(dimension, 'subdomain',
      subdomain => group(subdomain, 'topic', topic => topic.map(id => ({
        id,
        score: outcomes.get(id)?.score ?? null,
        applicability: outcomes.get(id)?.applicability ?? 'undetermined',
      }))))).map(cell => ({ ...cell, dimension: cell.id, areas: [domain + ':' + cell.id] })),
  }));
}

const technical = technicalHierarchy(catalogBundle);
assert.equal(technical.length, 6);
assert.equal(leaves(technical).length, 522);
assert(technical.every(domain => domain.children.length === 3));
assert(leaves(technical).some(row => row.applicability === 'not-applicable'));
assert.deepEqual(technicalHierarchy({ ...catalogBundle, checkpoints: [...catalogCheckpoints].reverse() }), technical);
const matrix = technical.flatMap(domain => domain.children.map(cell => modularReport([cell])));
assert.equal(matrix.length, 18);
assert.equal(matrix.filter(cell => cell.observed === 100).length, 12);
assert.equal(matrix.filter(cell => cell.observed === 0).length, 5);
assert.equal(matrix.filter(cell => cell.observed === null).length, 1);
assert.deepEqual(matrix.find(cell => cell.observed === null).bounds, [0, 100]);
const catalogReport = modularReport(technical);
assert.equal(catalogReport.weighted, 92.5);
assert.equal(catalogReport.observed, 59.459459459);
assert.deepEqual(catalogReport.bounds, [55, 62.5]);
assert.equal(catalogReport.status, 'provisional');
const applicable = applicableLeaves(technical, []);
assert(new Set(applicable.map(row => row.weight)).size > 1, 'catalog hierarchy produces unequal effective weights');
assert.equal(catalogReport.count, display(100 * applicable.filter(row => row.score !== null).length / applicable.length));
for (const dimension of Object.keys(dimensionWeights)) {
  const view = technical.map(domain => ({
    ...domain, children: domain.children.filter(cell => cell.dimension === dimension),
  }));
  const result = modularReport(view);
  assert.equal(result.observed, dimension === 'quality' ? 0 : 100);
  assert.equal(result.weighted, dimension === 'quality' ? 83.333333333 : 100);
}
const withoutDomain = technicalHierarchy({
  ...catalogBundle, checkpoints: catalogBundle.checkpoints.filter(checkpoint => checkpoint.domain !== 'AZN'),
});
assert.equal(leaves(withoutDomain).length, 522);
assert(leaves(withoutDomain.find(domain => domain.id === 'AZN').children)
  .every(row => row.applicability === 'undetermined' && row.score === null));
assert.equal(modularReport(withoutDomain).conditional, true);

function reseal(bundle) {
  bundle.context.id = contextDigest(bundle.context);
  for (const checkpoint of bundle.checkpoints) checkpoint.context = bundle.context.id;
}

function rejectsCatalog(change, expected) {
  const changed = structuredClone(catalogBundle);
  change(changed);
  assert.throws(() => technicalHierarchy(changed), expected);
}
rejectsCatalog(bundle => { bundle.context.scope += ' Mutated after freeze.'; }, /invalid context digest/);
rejectsCatalog(bundle => {
  bundle.context.candidates.AZN.pop();
  reseal(bundle);
}, /scope manifest mismatch/);
rejectsCatalog(bundle => {
  bundle.context.standardRevision = 'other-catalog';
  reseal(bundle);
}, /incompatible catalog revision/);
rejectsCatalog(bundle => {
  bundle.checkpoints[0].outcomes.push(bundle.checkpoints[1].outcomes[0]);
}, /out-of-scope criterion/);
rejectsCatalog(bundle => {
  const id = bundle.context.candidates.AZN.pop();
  bundle.context.candidates.ATH.push(id);
  reseal(bundle);
}, /scope manifest mismatch/);

const disputed = structuredClone(catalogBundle);
const claim = disputed.context.facts.find(fact => fact.id === absentKey);
const affected = disputed.checkpoints.flatMap(checkpoint => checkpoint.outcomes)
  .find(outcome => outcome.applicability === 'not-applicable' && outcome.facts.includes(absentKey));
assert(affected, 'fixture needs a supported non-applicability decision');
claim.state = 'unknown';
delete claim.evidence;
reseal(disputed);
assert.throws(() => technicalHierarchy(disputed), /exclusion rests on unknown facts/);
disputed.checkpoints[0].facts = [{ id: absentKey, state: 'present', evidence: ['scope'] }];
assert.throws(() => technicalHierarchy(disputed), /applicability requires revalidation/);
for (const outcome of disputed.checkpoints.flatMap(checkpoint => checkpoint.outcomes)) {
  if (!outcome.facts.includes(absentKey)) continue;
  const facts = new Map(catalogFacts).set(absentKey, disputed.checkpoints[0].facts[0]);
  outcome.applicability = catalogApplicability(criteria.get(outcome.criterion), facts, outcome.facts);
  delete outcome.score;
  outcome.reason = 'Revalidated applicability. Satisfaction evidence still outstanding.';
}
technicalHierarchy(disputed);
const alternate = { id: 'alternate', type: 'EVD.02', source: 'fixture:alternate',
  observation: 'Corroborates synthetic predicate value.' };
disputed.checkpoints[1].evidence = [alternate];
disputed.checkpoints[1].facts = [{ id: absentKey, state: 'present', evidence: [alternate.id] }];
const reconciled = consolidate(disputed, catalogContract);
assert.deepEqual(reconciled.facts.get(absentKey).evidence, ['alternate', 'scope']);
const reversed = { ...disputed, checkpoints: [...disputed.checkpoints].reverse() };
assert.deepEqual(consolidate(reversed, catalogContract).facts, reconciled.facts);
assert.deepEqual(technicalHierarchy(reversed), technicalHierarchy(disputed));
disputed.checkpoints[1].facts[0].state = 'absent';
assert.throws(() => technicalHierarchy(disputed), /conflicting resolved facts/);

const withRecord = structuredClone(modular);
const record = Buffer.from('Synthetic per-instance calculation and verification record.');
const recordId = digest(record);
withRecord.checkpoints[1].outcomes[1].record = recordId;
assert.throws(() => consolidate(withRecord), /missing assessment record/);
assert.throws(() => consolidate(withRecord, { attachments: new Map([[recordId, 'different bytes']]) }),
  /invalid assessment record digest/);
consolidate(withRecord, { attachments: new Map([[recordId, record]]) });
rejectsModular(bundle => { delete bundle.checkpoints[1].outcomes[1].reason; }, /required property 'reason'/);
rejectsModular(bundle => {
  bundle.checkpoints[1].outcomes[1].score = 2;
  delete bundle.checkpoints[1].outcomes[1].reason;
}, /required property 'reason'/);
rejectsModular(bundle => { delete bundle.checkpoints[1].outcomes[2].reason; }, /required property 'reason'/);
console.log('Catalog-backed modular integration passed for all 522 candidates and 18 domain-dimension cells');
