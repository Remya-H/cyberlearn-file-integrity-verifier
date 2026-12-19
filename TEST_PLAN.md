# v1.0 Acceptance Test Plan

Status: manual acceptance testing completed on 19 December 2026. All 8 planned tests passed; no defects observed in these scenarios. Candidate release awaits security review and release approval.

The project owner executed browser-based tests on the v1.0 HTML application and provided screenshots for TC-01–06 and TC-08, plus the actual exported JSON for TC-07. The automated Node Web Crypto logic test also passes; full automated browser testing was not run because the test environment lacked a working Chromium installation. This is not a cross-browser or independent security audit.

| ID | Scenario | Expected result | Observed result | Manual status |
| --- | --- | --- | --- | --- |
| TC-01 | Generate checksum of original.txt | SHA-256 matches independently computed checksum | Correct SHA-256 and 73-byte size | Pass |
| TC-02 | Verify original against original checksum | Match | Match displayed with identical hashes | Pass |
| TC-03 | Verify modified.txt against original checksum | Mismatch | Mismatch displayed; modified file was 72 bytes | Pass |
| TC-04 | Compare original.txt with original.txt | Match | Both hashes identical, Match displayed | Pass |
| TC-05 | Compare original.txt with modified.txt | Mismatch | Both hashes correct and different, Mismatch displayed | Pass |
| TC-06 | Submit invalid SHA-256 string 123456789 | Validation error | 64 hexadecimal character requirement displayed; no stale result | Pass |
| TC-07 | Save result as JSON | Download includes file, SHA-256, timestamp and outcome | Valid JSON; both file names, sizes and hashes independently checked; MISMATCH; limitations included | Pass |
| TC-08 | Clear after verification | Previous results and file inputs cleared | No file chosen in either input; Ready to check; copy/export hidden | Pass |

The repository's original.txt and modified.txt are fictional audit evidence examples. Independent reference values are listed in checksums.txt.

### TC-03 observation
19 December 2026, 17:09 UTC: modified.txt (72 bytes) produced SHA-256 81d18caf232b5e17f721112d9c5cae67e9099943aa14decb5d30c9d01a361071, matching the independent reference for the modified file. The tool correctly displayed Mismatch against the original baseline.

### TC-07 observation
The exported report dated 2026-12-19T17:15:26.156Z identified original.txt (73 bytes), modified.txt (72 bytes), SHA-256, compare mode, version 1.0 and outcome MISMATCH. Both reported digests matched independent calculations.

## Release checklist
- [x] Complete manual acceptance testing
- [ ] Review security limitations and documentation
- [ ] Decide distribution licence and repository visibility
- [ ] Publish candidate as v1.0 and enable GitHub Pages
- [ ] Prepare launch announcement and feedback channels

Reports are unsigned and their timestamps are derived from the local device. A matching checksum alone does not prove authenticity, safety, or chain of custody.
