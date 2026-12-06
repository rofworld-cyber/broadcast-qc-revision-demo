# Broadcast QC Revision Check

A small, runnable demo of a broadcast QC gate after a late schedule change. All slots, products, prices, frame identifiers and centrally accepted receipts are invented. No company code, footage, logs, credentials, or paid API calls.

## Run

`node qc-demo.js` (Node.js 18+, no packages required).

## What it shows

- Replacing a video after local review sends the slot back to review instead of reusing a pass from the old revision.
- A local result is not enough: the central receipt must attest to the same slot, product, approved revision, frame, time and price.
- The schedule diff queues changed active slots and leaves unaffected evidence reusable.

Ten synthetic checks: one valid receipt, missing results, the same product in another slot, a stale video, missing evidence, the wrong price, three invalid central receipts, plus a schedule delta. The prototype uses predetermined readings and mock receipts. It does not perform OCR, call Grok, handle cancellation workflows, or measure live accuracy.

## Proposed next step with Grok Build

Extend the regression tests for last-minute revisions and cancellations. Separately, use labeled synthetic Korean product graphics to measure missed discrepancies and unnecessary review flags, and share minimal reproducible cases with the Grok team.

