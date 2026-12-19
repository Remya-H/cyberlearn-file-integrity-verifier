# CyberLearn File Integrity Verifier

[![CyberLearn File Integrity Verifier application preview](cyberlearn-verifier-preview.jpg)](https://remya-h.github.io/cyberlearn-file-integrity-verifier/)

## Launch the application

**[Open the live File Integrity Verifier →](https://remya-h.github.io/cyberlearn-file-integrity-verifier/)** — no installation or account required.

**[Download v1.0.0 (ZIP)](https://github.com/Remya-H/cyberlearn-file-integrity-verifier/archive/refs/tags/v1.0.0.zip)** · [Release notes](https://github.com/Remya-H/cyberlearn-file-integrity-verifier/releases/tag/v1.0.0) · [Application source](index.html)

To run offline: download and extract the ZIP, then open `index.html` in a compatible browser. The ZIP includes the MIT licence.


A lightweight, browser-based SHA-256 file integrity tool for security professionals, students and anyone who needs to check whether file contents have changed.

## Features

- Generate a SHA-256 checksum for a selected file.
- Verify a file against a known-good checksum.
- Compare two selected files using their SHA-256 checksums.
- Copy the calculated checksum or save a timestamped JSON evidence report.
- Process files locally in the browser, without a backend, account, analytics or external dependencies.

## Get started

Open `index.html` in a current Chrome, Edge or Firefox browser. If local-file access to Web Crypto is unavailable, serve the folder on localhost with `python -m http.server 8000` and open `http://localhost:8000`.

1. Choose a verification method.
2. Select the file (and the reference checksum or second file, if relevant).
3. Run the check and review the output.
4. Optionally copy the checksum or save the JSON report.

File names and checksums are included in exported reports; handle them according to your organisation's data classification and evidence-handling policies.

## Security use cases

- Check a downloaded package against a checksum obtained from its trusted publisher.
- Create a baseline fingerprint for audit evidence and later verify the retained copy.
- Compare two versions of an artefact without inspecting their contents.

## Security boundaries and limitations

This tool uses SHA-256 via the browser's Web Crypto API. It does not upload selected files or make external requests. The implementation reads each selected file into memory, so v1 limits each file to 100 MiB.

A checksum match indicates matching contents, with the usual cryptographic assumptions. It does **not** establish publisher identity, provenance, maliciousness, or safety. A checksum must be obtained and protected independently to be meaningful. A mismatch does not necessarily imply malicious alteration.

This is an educational utility, not a continuous file-integrity monitoring service, digital-signature verifier or certified evidence-management system. JSON reports are unsigned and can be edited. For sensitive evidence use a trusted, reviewed offline copy of the tool and an approved storage and chain-of-custody process.

## Test

Run the dependency-free logic test with Node.js 20 or later: `node logic-test.cjs`. This exercises the actual embedded script with Node Web Crypto and a minimal DOM substitute. It is not a full browser test.

The browser test script in `browser-test.cjs` checks the known SHA-256 vector for "abc", a zero-byte file, upper-case and lower-case reference checksums, mismatch, two-file comparison, invalid input, reset and report export.

To run it, install Playwright in your local environment and its Chromium browser:

```sh
npm install --no-save playwright
npx playwright install chromium
node browser-test.cjs
```

## Project

Part of the CyberLearn security learning initiative. Version 1.0 is deliberately scoped to on-demand SHA-256 verification. Possible future work: multi-file manifests, baseline history, streaming hashing for larger files, and signed reports.

Built with AI-assisted development. Review the implementation and security boundaries before relying on it in a production or regulated environment.


## Delivery plan and product roadmap

Release baseline: **19 December 2026**. Future dates below are proposed, subject to feedback and capacity.

| Workstream | Milestone | Dependency | Target | Status |
|---|---|---|---|---|
| Scope and build | Standalone SHA-256 verifier and documentation | Requirements | 19 Dec 2026 | Done |
| Validation | Eight manual acceptance cases; Node logic tests | Build | 19 Dec 2026 | Done |
| Assurance | Security review and MIT licence | Validation | 19 Dec 2026 | Done |
| Release | Public repository, tagged release, HTTPS deployment | Approval | 19 Dec 2026 | Done |
| Adoption | Announce and gather feedback | Release | Dec 2026 (proposed) | To do |
| Quality | Complete automated browser and accessibility checks | Build | Jan 2027 (proposed) | To do |
| v1.1 | Agree scope, implement and test prioritised improvements | Feedback and quality checks | Jan 2027 (proposed) | Planned |
| v1.2 | Explore multi-file manifests and baseline workflow | v1.1 and user demand | Feb–Mar 2027 (proposed) | Discovery |
| Future | Assess streaming hashes for larger files and signed reports | Feasibility and security review | TBD | Backlog |

Release gates: agreed scope, acceptance evidence, security/privacy review, documented limitations, versioned release and hosted smoke check.

See [TEST_PLAN.md](TEST_PLAN.md), [SECURITY_REVIEW.md](SECURITY_REVIEW.md), [MIT licence](LICENSE) and [release history](https://github.com/Remya-H/cyberlearn-file-integrity-verifier/releases).

Feedback: [raise an issue](https://github.com/Remya-H/cyberlearn-file-integrity-verifier/issues) with reproduction steps or improvement suggestions. Please do not include sensitive files, names or checksums.
