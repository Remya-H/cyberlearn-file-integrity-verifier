# v1.0 Acceptance Test Plan

Status: candidate release under acceptance testing (19 December 2026).

Manual browser test evidence: the project owner shared screenshots for TC-01 and TC-02. Remaining cases must be confirmed before release. The automated logic test passes; full automated browser testing has not been completed.

| ID | Scenario | Expected result | Manual status |
| --- | --- | --- | --- |
| TC-01 | Generate checksum of original.txt | SHA-256 matches independently computed checksum | Pass |
| TC-02 | Verify original against original checksum | Match | Pass |
| TC-03 | Verify modified.txt against original checksum | Mismatch | In progress |
| TC-04 | Compare original.txt with original.txt | Match | Pending |
| TC-05 | Compare original.txt with modified.txt | Mismatch | Pending |
| TC-06 | Submit an invalid SHA-256 string | Validation error | Pending |
| TC-07 | Save result as JSON | Download includes file, SHA-256, timestamp and outcome | Pending |
| TC-08 | Clear after verification | Previous results and file inputs cleared | Pending |

The repository's original.txt and modified.txt are fictional audit evidence examples. The independently calculated values are listed in checksums.txt.

## Release checklist
- [ ] Complete manual acceptance testing
- [ ] Review security limitations and documentation
- [ ] Decide distribution licence and repository visibility
- [ ] Publish candidate as v1.0 and enable GitHub Pages
- [ ] Prepare launch announcement and feedback channels

Reports are unsigned and their timestamps are derived from the local device. A matching checksum alone does not prove authenticity, safety, or chain of custody.
