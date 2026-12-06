'use strict';

// Run with Node.js: node qc-demo.js
const assert = require('node:assert/strict');

function check(slot, local, receipt) {
  if (!local || local.slotId !== slot.slotId || local.product !== slot.product) {
    return 'REVIEW_RESULT_MISSING';
  }
  if (local.revision !== slot.revision) return 'REVIEW_STALE_REVISION';
  if (!Number.isFinite(local.frameSecond) || local.frameSecond < 0 ||
      !local.frameId || !Number.isFinite(local.observedPrice)) {
    return 'REVIEW_EVIDENCE_MISSING';
  }
  if (local.observedPrice !== slot.approvedPrice) return 'REVIEW_PRICE_MISMATCH';
  if (!receipt || receipt.slotId !== slot.slotId || receipt.product !== slot.product ||
      receipt.revision !== slot.revision || receipt.frameId !== local.frameId ||
      receipt.frameSecond !== local.frameSecond ||
      receipt.checkedPrice !== slot.approvedPrice || receipt.status !== 'ACCEPTED') {
    return 'REVIEW_CENTRAL_RECEIPT_MISSING_OR_STALE';
  }
  return 'PASS';
}

const slot = { slotId: 'DEMO-03', product: 'DEMO-MUG', revision: 'v2', approvedPrice: 19000 };
const local = { ...slot, frameId: 'synthetic-frame-A', frameSecond: 12.5, observedPrice: 19000 };
const receipt = { ...slot, frameId: local.frameId, frameSecond: local.frameSecond,
  checkedPrice: local.observedPrice, status: 'ACCEPTED' };

function changedSlots(previousSchedule, currentSchedule) {
  const previousById = new Map(previousSchedule.map(row => [row.slotId, row]));
  return currentSchedule.filter(row => {
    const previous = previousById.get(row.slotId);
    return !previous || previous.product !== row.product ||
      previous.revision !== row.revision || previous.approvedPrice !== row.approvedPrice;
  });
}

const examples = [
  ['same slot, revision, frame and central receipt', slot, local, receipt, 'PASS'],
  ['no local result after a late addition', slot, null, null, 'REVIEW_RESULT_MISSING'],
  ['repeated product in another slot', slot, { ...local, slotId: 'DEMO-01' },
    receipt, 'REVIEW_RESULT_MISSING'],
  ['approved asset changed after the local read', { ...slot, revision: 'v3' },
    local, receipt, 'REVIEW_STALE_REVISION'],
  ['price reading has no frame ID', slot, { ...local, frameId: '' },
    receipt, 'REVIEW_EVIDENCE_MISSING'],
  ['evidence points to a different price', slot, { ...local, observedPrice: 20000 },
    receipt, 'REVIEW_PRICE_MISMATCH'],
  ['local result has no central receipt', slot, local, null,
    'REVIEW_CENTRAL_RECEIPT_MISSING_OR_STALE'],
  ['central receipt still refers to the previous revision', slot, local,
    { ...receipt, revision: 'v1' }, 'REVIEW_CENTRAL_RECEIPT_MISSING_OR_STALE'],
  ['central receipt still refers to the previous price', slot, local,
    { ...receipt, checkedPrice: 20000 }, 'REVIEW_CENTRAL_RECEIPT_MISSING_OR_STALE']
];

for (const [name, approved, result, accepted, expected] of examples) {
  const actual = check(approved, result, accepted);
  assert.equal(actual, expected, name);
  console.log(name + ' -> ' + actual);
}
const otherSlot = { ...slot, slotId: 'DEMO-04', product: 'DEMO-BOWL' };
const revisedOtherSlot = { ...otherSlot, revision: 'v3' };
const changed = changedSlots([slot, otherSlot], [slot, revisedOtherSlot]);
assert.equal(JSON.stringify(changed.map(row => row.slotId)), '["DEMO-04"]');
assert.equal(check(slot, local, receipt), 'PASS');
console.log('unrelated schedule row changed -> only DEMO-04 needs recheck');
const count = examples.length + 1;
console.log(count + '/' + count + ' synthetic cases passed.');
