# Security and privacy review — v1.0

Date: 19 December 2026 | Scope: initial public release candidate

## Purpose and scope
This is a lightweight, on-demand file content integrity utility. It is not continuous file integrity monitoring, a malware scanner, a signature verifier, a trusted timestamping service or a regulated evidence-management system. This is a lightweight source review and functional assessment, not an independent penetration test or certification.

Reviewed HTML SHA-256: `e82297380cf179ac27c5845f592e600fbdcb181d3a9a9f025862b391c861979b`.

## Security assessment
| Area | Implemented control and evidence | Residual risk / limitation |
| --- | --- | --- |
| Cryptographic integrity | Native Web Crypto SHA-256; known-answer and empty-file logic tests passed; independent sample hashes matched in manual testing | Trust requires a protected, independently obtained baseline; equality does not prove safety or publisher identity |
| Data confidentiality | File bytes read in browser memory; no backend, analytics, external runtime libraries, upload or persistence code | Browser, extensions, local device and hosting source remain trust dependencies. Hosted access generates ordinary hosting logs; exported reports include file names and hashes |
| Input and output safety | 64-character hexadecimal validation; file size check; user-controlled text rendered using textContent; invalid input confirmed in manual test | No independent security testing or full browser compatibility matrix |
| Network restriction | Restrictive meta Content Security Policy blocks ordinary resource loads, connection requests and form actions; inline application script and styles permitted | Policy is defence in depth, not proof against a compromised page, browser or host; inline script allowance can be strengthened in a future version |
| Resource usage | 100 MiB per-file size limit; two files hashed sequentially in a normal comparison | Web Crypto digest reads complete input into memory; repeated changes during hashing can leave overlapping work in flight. Use one check at a time; consider streaming or worker-based processing later |
| Evidence report | Local JSON export records algorithm, files, hash values, outcome, version and UTC device time; exported report independently validated | Report is editable and unsigned; device clock is not a trusted timestamp. Store and protect records in approved evidence systems |
| State handling | Inputs and visible result cleared; stale asynchronous results suppressed by generation token; reset manually validated | Clear is not guaranteed memory zeroisation or removal of already downloaded reports |

## Data flow
Selected file(s) → browser memory → Web Crypto digest → local result → optional user-initiated clipboard or JSON download. No selected file contents are intentionally transmitted to a backend by this implementation.

GitHub Pages hosting, if enabled, may record visitor IP addresses for security purposes. For sensitive or regulated evidence, use a trusted, reviewed offline copy on an approved device and follow applicable organisational data handling rules. Never submit confidential files or report details in public issues.

## Verification evidence
- 8/8 planned manual acceptance cases passed (see [TEST_PLAN.md](TEST_PLAN.md)).
- Automated Node Web Crypto logic test passed. Full automated browser testing was not completed; manual browser tests were executed by the project owner.
- Sample evidence is fictional and safe for public demonstration. No client evidence is included in the repository.

## Release assessment
Conditional go for an educational public v1.0 release with the documented limitations above. Before publishing: confirm distribution licence and visibility, use HTTPS on the hosted page, perform a hosted smoke test and retain an offline download option. No claim of compliance certification or independent security assurance is made.

## Future improvements
- Full browser compatibility and accessibility testing.
- Measure and bound concurrent memory use; evaluate streaming or worker-based processing.
- Stronger script policy and reproducible release checksums.
- Multi-file baselines and signed reports, with an explicit chain-of-custody model.

## Reporting problems
Report ordinary bugs through repository Issues using fictional sample files. Do not publish vulnerability details that expose users or confidential evidence; arrange a private disclosure channel with the maintainer first.

## Technical references
- [MDN Web Crypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) — secure-context requirement and whole-input memory behaviour.
- [GitHub Pages overview](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) — hosting and visitor IP logging.
