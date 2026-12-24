'use strict';

const assert = require('node:assert/strict');
const mix = { capability: 35, quality: 45, experience: 20 };
const sum = values => values.reduce((total, value) => total + value, 0);

function minimum(instances) {
  assert(instances.length > 0);
  for (const { lower, upper, verified } of instances) {
    assert(Number.isInteger(lower) && Number.isInteger(upper) && lower >= 0 && upper <= 4 && lower <= upper);
    assert.equal(typeof verified, 'boolean');
  }
  const lower = Math.min(...instances.map(i => i.lower));
  const upper = Math.min(...instances.map(i => i.upper));
  return { lower, upper, score: lower === upper ? lower : null, verified: instances.every(i => i.verified) };
}

function assess(candidates, weight, materialAreas = []) {
  const applicable = candidates.filter(row => row.applicability === 'applicable');
  const unresolved = candidates.filter(row => row.applicability === 'undetermined');
  const assigned = applicable.filter(row => row.result.score !== null);
  const complete = applicable.filter(row => row.result.verified);
  const critical = applicable.filter(row => row.critical);
  const criticalComplete = critical.filter(row => row.result.verified && row.result.score !== null);
  const assignedWeight = sum(assigned.map(weight));
  const applicableWeight = sum(applicable.map(weight));
  const observed = assignedWeight ? sum(assigned.map(row => 25 * weight(row) * row.result.score)) / assignedWeight : null;
  const bounds = applicableWeight
    ? ['lower', 'upper'].map(side => sum(applicable.map(row => 25 * weight(row) * row.result[side])) / applicableWeight)
    : null;
  const requiredVerificationOutstanding = applicable.filter(row => row.materialRequiredVerificationOutstanding);
  const materialContradictions = assigned.filter(row => row.materialContradictionAffectingScore);
  const qualification = {
    weightedFloor: applicableWeight > 0 && 100 * assignedWeight >= 90 * applicableWeight,
    countFloor: applicable.length > 0 && 100 * assigned.length >= 80 * applicable.length,
    materialAreaFloor: materialAreas.every(area => area.weightedCoverageNumerator > 0 &&
      100 * area.weightedCoverageNumerator >= 75 * area.weightedCoverageDenominator),
    applicabilityResolved: unresolved.length === 0,
    criticalVerificationComplete: unresolved.length === 0 && criticalComplete.length === critical.length,
    noOutstandingMaterialRequiredVerification: requiredVerificationOutstanding.length === 0,
    noUnresolvedContradictionsAffectingAssignedScores: materialContradictions.length === 0
  };
  let status = 'Provisional';
  if (!applicable.length && !unresolved.length) status = 'Not Applicable';
  else if (observed === null) status = 'Unavailable';
  else if (Object.values(qualification).every(Boolean)) {
    if (assigned.length < applicable.length) status = 'Qualified';
    else if (complete.length === applicable.length) status = 'Complete';
  }
  return {
    applicable: applicable.length, assigned: assigned.length, unassigned: applicable.length - assigned.length,
    countCoverage: applicable.length ? 100 * assigned.length / applicable.length : null,
    weightedCoverage: applicableWeight ? 100 * assignedWeight / applicableWeight : null,
    weightedCoverageNumerator: assignedWeight, weightedCoverageDenominator: applicableWeight,
    complete: complete.length, criticalComplete: criticalComplete.length, criticalApplicable: critical.length,
    criticalCoverage: critical.length ? 100 * criticalComplete.length / critical.length : null,
    observed, bounds, displayBounds: bounds?.map((n, i) =>
      (i ? Math.ceil : Math.floor)(Number((10 * n).toFixed(10))) / 10) ?? null,
    boundsScope: bounds ? (unresolved.length ? 'confirmed-applicable' : 'complete-scope') : null,
    conditional: unresolved.length > 0 && observed !== null,
    qualification, outstanding: requiredVerificationOutstanding.map(row => row.id),
    unresolvedContradictions: materialContradictions.map(row => row.id), status
  };
}

function calculate(input) {
  assert.equal(new Set(input.criteria.map(row => row.id)).size, input.criteria.length);
  for (const finding of input.confirmedFindings) {
    if (finding.type !== 'concurrency invariant violation') continue;
    const criterion = input.criteria.find(row => row.id === finding.criterion);
    const instance = criterion?.instances.find(item => item.scope === finding.instance);
    assert.equal(criterion?.id, 'IDN-02-Q-004');
    assert(criterion.applicability === 'applicable' && instance && instance.upper <= 2,
      'A confirmed Q-004 invariant violation excludes anchors 3 and 4 in its instance');
    assert(finding.finding && finding.evidence?.length && finding.gateImplication,
      'Record the concrete violation, supporting evidence and independent gate implication');
  }
  const rows = input.criteria.map(row => {
    assert(['applicable', 'not-applicable', 'undetermined'].includes(row.applicability));
    assert(Object.hasOwn(mix, row.dimension));
    for (const key of ['critical', 'materialRequiredVerificationOutstanding', 'materialContradictionAffectingScore']) {
      assert.equal(typeof row[key], 'boolean', row.id + ' ' + key);
    }
    return { ...row, result: row.applicability === 'applicable' ? minimum(row.instances) : null };
  });
  const groups = Object.fromEntries(Object.keys(mix).map(d => [d, rows.filter(row => row.dimension === d)]));
  const dimensions = Object.fromEntries(Object.entries(groups).map(([d, group]) => [d, assess(group, () => 1)]));
  // A shared integer denominator preserves the exact relative dimension weights at qualification boundaries.
  const commonDenominator = Object.values(dimensions).reduce((n, view) => n * (view.applicable || 1), 1);
  // The predeclared material areas for this pilot are the applicable dimension views.
  const areas = Object.values(dimensions).filter(view => view.status !== 'Not Applicable');
  const subdomain = assess(rows, row => mix[row.dimension] * commonDenominator / dimensions[row.dimension].applicable, areas);
  return {
    experimental: true, product: input.product, arsBase: input.arsBase, dimensions, subdomain,
    candidates: rows.length, excluded: rows.filter(row => row.applicability === 'not-applicable').length,
    applicabilityResolutionCoverage: 100 * rows.filter(row => row.applicability !== 'undetermined').length / rows.length,
    results: Object.fromEntries(rows.map(row => [row.id, row.result])), gate: input.gate,
    confirmedFindings: input.confirmedFindings
  };
}

function selfTest() {
  const i = (lower, upper = lower, verified = false) => ({ lower, upper, verified });
  for (let n = 0; n <= 4; n++) assert.equal(minimum([i(n)]).score, n);
  assert.deepEqual(minimum([i(3, 4), i(4)]), { lower: 3, upper: 4, score: null, verified: false });
  assert.deepEqual(minimum([i(2), i(2, 4)]), { lower: 2, upper: 2, score: 2, verified: false });
  assert.equal(minimum([i(0), i(3, 4)]).score, 0);
  assert.equal(minimum([i(4), i(4, 4, true)]).verified, false);

  const sample = (score, changes = {}) => ({
    id: 'fixture', applicability: 'applicable', critical: false,
    materialRequiredVerificationOutstanding: false, materialContradictionAffectingScore: false,
    result: { score, lower: score ?? 0, upper: score ?? 4, verified: score !== null }, ...changes
  });
  const qualified = [...Array.from({ length: 9 }, () => sample(4)), sample(null)];
  assert.equal(assess(qualified, () => 1).status, 'Qualified');
  assert.equal(assess([sample(4)], () => 1).status, 'Complete');
  assert.equal(assess([sample(null)], () => 1).status, 'Unavailable');
  assert.equal(assess([sample(null, { applicability: 'not-applicable' })], () => 1).status, 'Not Applicable');
  assert.equal(assess([sample(4), sample(null, { applicability: 'undetermined' })], () => 1).status, 'Provisional');
  assert.equal(assess([sample(4, { materialRequiredVerificationOutstanding: true })], () => 1).status, 'Provisional');
  assert.equal(assess([sample(4, { critical: true, result: minimum([i(4)]) })], () => 1).status, 'Provisional');
  assert.equal(assess([sample(4, { materialContradictionAffectingScore: true })], () => 1).status, 'Provisional');
  assert.equal(assess([sample(4)], () => 1, [{ weightedCoverageNumerator: 3, weightedCoverageDenominator: 4 }]).status, 'Complete');
  assert.equal(assess([sample(4)], () => 1, [{ weightedCoverageNumerator: 74, weightedCoverageDenominator: 100 }]).status, 'Provisional');
  const pilot = require('./criterion-outcomes.json');
  assert.deepEqual(calculate(pilot), require('./calculation-results.json'));
  const failedGate = calculate({ ...pilot, gate: { ...pilot.gate, status: 'Failed' } });
  assert.deepEqual(failedGate.subdomain, calculate(pilot).subdomain);
  assert.equal(failedGate.gate.status, 'Failed');
  const counterexample = structuredClone(pilot);
  const overlap = counterexample.criteria.find(row => row.id === 'IDN-02-Q-004');
  const affected = overlap.instances[0];
  counterexample.confirmedFindings.push({
    criterion: overlap.id, instance: affected.scope, type: 'concurrency invariant violation',
    finding: 'Synthetic fixture establishes a state invariant violation.', evidence: ['synthetic'],
    gateImplication: 'Independent gate consequence remains undetermined in this fixture.'
  });
  assert.throws(() => calculate(counterexample), /excludes anchors 3 and 4/);
  affected.upper = 2;
  const maturity = calculate(counterexample);
  assert.equal(maturity.results[overlap.id].score, 2);
  assert.equal(maturity.confirmedFindings.at(-1).type, 'concurrency invariant violation');
  assert.equal(maturity.gate.status, 'Undetermined');
  console.log('Experimental aggregation, ARS qualification, independent gate and committed replay checks passed.');
}

if (process.argv.includes('--self-test')) selfTest();
else console.log(JSON.stringify(calculate(require('./criterion-outcomes.json')), null, 2));
