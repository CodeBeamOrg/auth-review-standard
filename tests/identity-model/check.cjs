const assert = require('node:assert/strict');
const fs = require('node:fs');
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
for (const directory of ['criteria/identity', 'vocabulary', 'taxonomy', 'references', 'security-gates']) {
  const files = fs.readdirSync(path.join(root, directory)).filter(name => name.endsWith('.yaml'));
  yamlCounts.push(directory + '=' + files.length);
  for (const file of files) {
    const name = directory + '/' + file;
    const value = parse(read(name));
    const kind = { 'criteria/identity': 'criterion-catalog', vocabulary: 'vocabulary', taxonomy: 'taxonomy' }[directory];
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
const catalog = records.get('criteria/identity/identity-model.yaml');
const taxonomy = records.get('taxonomy/identity.yaml');
const gateCatalog = records.get('security-gates/identity.yaml');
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
assert.equal(taxonomy.taxonomy_version, catalog.dependencies.taxonomy);
assert.equal(gateCatalog.catalog_version, catalog.dependencies.security_gates);
assert.equal(gateCatalog.standard_version, catalog.dependencies.standard);
assert.equal(catalog.dependencies.schemas.criterion, '0.1.0', 'pilot schema revision bound to checkout');
for (const [key, version] of Object.entries(catalog.dependencies.vocabulary)) assert.equal(vocab.get(key)?.version, version, key);
function resolve(category, key) {
  assert(catalog.dependencies.vocabulary[category], 'Missing declared dependency ' + category);
  assert(vocab.get(category)?.keys.has(key), 'Unresolved ' + category + ':' + key);
}
const expressionSchema = schema.criterion.$id ?? 'criterion.schema.json';
const validateExpression = ajv.getSchema(expressionSchema + '#/$defs/applicabilityExpression');
const applicabilityCategories = {
  responsibility: 'RSP', 'required-capability': 'CAP', 'implemented-capability': 'CAP',
  mechanism: 'MEC', configuration: 'CFG',
};
function inspectExpression(node) {
  if (node.type) {
    const category = applicabilityCategories[node.type];
    assert(category, 'Condition resolution outside pilot validator scope: ' + node.type);
    resolve(category, node.value);
  } else if (node.not) inspectExpression(node.not);
  else (node.all ?? node.any ?? []).forEach(inspectExpression);
}
function checkExpression(node) {
  assert(validateExpression(node), ajv.errorsText(validateExpression.errors));
  inspectExpression(node);
}
const criteria = new Map(catalog.criteria.map(record => [record.id, record]));
const gates = new Map(gateCatalog.gates.map(record => [record.id, record]));
assert.equal(criteria.size, catalog.criteria.length);
assert.equal(gates.size, gateCatalog.gates.length);
assert.equal(catalog.catalog_id, 'CAT-' + catalog.classification.subdomain.replace('.', '-'));
assert.equal(catalog.classification.domain, taxonomy.domain.id ?? taxonomy.domain);
const subdomain = taxonomy.subdomains.find(record => record.id === catalog.classification.subdomain);
assert(subdomain);
for (const criterion of criteria.values()) {
  const c = criterion.classification;
  assert.equal(c.assessment_type, catalog.classification.assessment_type);
  assert.equal(c.domain, catalog.classification.domain);
  assert.equal(c.subdomain, subdomain.id);
  assert(subdomain.topics.some(topic => topic.key === c.topic), criterion.id);
  assert(criterion.id.startsWith(c.subdomain.replace('.', '-') + '-' + c.dimension[0].toUpperCase() + '-'));
  checkExpression(criterion.applicability.expression);
  for (const key of [...(criterion.responsibility?.primary ?? []), ...(criterion.responsibility?.related ?? [])]) resolve('RSP', key);
  for (const method of criterion.evidence.verification_methods) resolve('VFM', method);
  for (const v of criterion.evidence.verification_paths ?? []) for (const method of v.methods) resolve('VFM', method);
  for (const key of criterion.security?.properties ?? []) resolve('SEC', key);
  for (const key of criterion.security?.threats ?? []) resolve('THR', key);
  for (const key of criterion.configuration?.conditions ?? []) resolve('CFG', key);
  for (const key of ['related', 'prerequisites', 'shared_evidence']) {
    for (const id of criterion.relationships?.[key] ?? []) assert(id !== criterion.id && criteria.has(id), id);
  }
  for (const { gate_id } of criterion.security?.gate_conditions ?? []) {
    assert(gates.get(gate_id)?.related_criteria?.includes(criterion.id), criterion.id + ' -> ' + gate_id);
  }
  for (const mapping of criterion.references ?? []) {
    const record = references.get(mapping.reference_id);
    assert(record && record.registry_version === catalog.dependencies.references, mapping.reference_id);
    assert.equal(record.version, mapping.version);
    assert(record.reference_roles.includes(mapping.role));
    if (mapping.verification_status === 'verified') assert(record.verification.version_verified);
    assert.notEqual(mapping.role, 'NR', 'Pilot candidates are not adopted normative references');
  }
  const anchors = { binary: ['0', '4'], ternary: ['0', '2', '4'], ordinal: ['0', '1', '2', '3', '4'] };
  assert.deepEqual(Object.keys(criterion.assessment.anchors), anchors[criterion.assessment.model], criterion.id);
}
function checkPrerequisites(id, route = []) {
  assert(!route.includes(id), 'Circular criterion prerequisite: ' + [...route, id].join(' -> '));
  for (const prerequisite of criteria.get(id).relationships?.prerequisites ?? []) checkPrerequisites(prerequisite, [...route, id]);
}
for (const id of criteria.keys()) checkPrerequisites(id);
for (const gate of gates.values()) {
  assert.equal(gate.status, 'draft');
  checkExpression(gate.applicability.expression);
  for (const key of gate.security_properties) resolve('SEC', key);
  for (const key of gate.threats) resolve('THR', key);
  for (const id of gate.related_criteria ?? []) {
    assert(criteria.get(id)?.security?.gate_conditions?.some(condition => condition.gate_id === gate.id), gate.id + ' -> ' + id);
  }
}
console.log(Object.keys(schema).length, 'Draft 2020-12 schemas compiled;', records.size, 'YAML documents parsed;',
  criteria.size, 'criteria;', gates.size, 'draft gates;', references.size, 'candidate reference records');
console.log('YAML by directory:', yamlCounts.join(', '));

if (process.exitCode) process.exit(process.exitCode);

// Evaluate only the expression forms exercised by the current pilot. Missing facts are unknown.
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
const tests = [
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
console.log(tests.length, 'pilot applicability cases passed; 3 malformed/unresolved expressions rejected');

for (const criterion of catalog.criteria.filter(item => item.classification.dimension === 'experience')) {
  assert.equal(criterion.assessment.model, 'binary', criterion.id);
  assert(criterion.evidence.verification_methods.includes('workflow-assessment'), criterion.id);
}

const validateSuite = ajv.getSchema(schema['test-vector-suite'].$id ?? 'test-vector-suite.schema.json');
const numericalSuite = parse(read('test-vectors/scoring/standard-assessment.yaml'));
const evidenceSuite = parse(read('test-vectors/criteria/standard-assessment.yaml'));
for (const suite of [numericalSuite, evidenceSuite]) {
  assert(validateSuite(suite), ajv.errorsText(validateSuite.errors));
  assert.equal(new Set(suite.vectors.map(vector => vector.id)).size, suite.vectors.length);
}
for (const vector of evidenceSuite.vectors) {
  assert(criteria.has(vector.input.criterion) || gates.has(vector.input.criterion), vector.id);
}

// Fixture weights are already normalized per admissible scenario. These cases
// isolate the reporting floor and bounds from hierarchy and qualification.
function summarizeScenario(rows) {
  const scored = rows.filter(row => row.score !== null);
  const sumWeight = items => items.reduce((total, row) => total + row.weight, 0);
  const total = sumWeight(rows);
  assert.equal(total, 100);
  const weight = sumWeight(scored);
  const contribution = scored.reduce((sum, row) => sum + row.weight * row.score, 0);
  const coveredAreas = new Set(scored.flatMap(row => row.areas));
  return {
    observed: weight ? contribution / weight : null,
    bounds: [contribution / total, (contribution + (total - weight) * 100) / total],
    representative: weight > total / 2 && scored.length > rows.length / 2
      && rows.every(row => row.areas.every(area => coveredAreas.has(area))),
  };
}

for (const vector of numericalSuite.vectors) {
  const { scenarios, scenario_inventory_complete: exhaustive, gate } = vector.input;
  const results = scenarios.map(summarizeScenario);
  const confirmed = results[0];
  const report = exhaustive && confirmed.observed !== null && results.every(result => result.representative);
  const bounds = exhaustive ? [
    Math.min(...results.map(result => result.bounds[0])),
    Math.max(...results.map(result => result.bounds[1])),
  ] : confirmed.bounds;
  const round = value => value === null ? null : Number(value.toFixed(9));
  assert.deepEqual({
    status: report ? 'provisional' : 'unavailable',
    observed: round(confirmed.observed),
    headline: report ? round(confirmed.observed) : null,
    bounds: bounds.map(round),
    gate,
  }, {
    ...vector.expected,
    observed: round(vector.expected.observed),
    headline: round(vector.expected.headline),
  }, vector.id);
}
console.log(numericalSuite.vectors.length, 'numerical reporting vectors executed;',
  evidenceSuite.vectors.length, 'semantic vectors structurally validated');



