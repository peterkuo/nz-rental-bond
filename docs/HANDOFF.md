# HANDOFF — nz-rental-bond

- **Status**: `PUBLISHED_UPGRADED` (`v003`, T2-MEDIUM #21 disability assist dog exemption & `calculator-kit v1.2` upgrade)
- **Updated**: `2027-01-01`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs nz-rental-bond`
- **Independent Jury 2.2 Audit**: PASS (R1, 98/100, 0 P0 / 0 P1, all 3 CDP captures visually inspected)

## Notes for GH Publisher
- Run standard single-line repo creation, push to `main`, enable GitHub Pages, and enqueue `directory-queue` using `tools/directory-names.json`.
