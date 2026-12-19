# Broadcast QC Revision Check

A zero-dependency, runnable reference implementation of a broadcast quality-control (QC) verification gate after late schedule changes. All slots, products, prices, frame identifiers, and centrally accepted receipts are synthetic. No proprietary code, footage, logs, credentials, or paid API calls are included.

## Run

`node qc-demo.js` (Node.js 18+, no external packages required).

## What it shows

- Replacing a video after local review sends the slot back to review instead of reusing a pass from an outdated revision.
- A local result is not enough: the central receipt must attest to the same slot, product, approved revision, frame, time, and price.
- The schedule diff queues changed active slots while keeping unaffected evidence reusable.

Ten synthetic checks cover one valid receipt, missing results, the same product in another slot, a stale video, missing evidence, the wrong price, three invalid central receipts, and a schedule delta. The prototype uses predetermined readings and mock receipts; it does not currently perform live OCR or full cancellation workflows.

## Roadmap

- Expand regression tests for last-minute video revisions and cancellation workflows.
- Add automated frame-evidence verification using labeled synthetic Korean broadcast product graphics to measure missed discrepancies and false-positive review flags.

## License

MIT
