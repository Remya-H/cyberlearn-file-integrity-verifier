# CyberLearn File Integrity Verifier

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
