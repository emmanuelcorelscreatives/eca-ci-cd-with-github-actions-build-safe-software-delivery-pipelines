# Lesson 49: standalone fresh-operator rehearsal

This is a **local simulation**, not the full hosted acceptance test. From an extracted repository or Git checkout with Node 22 or 24 already available, run:

```bash
node --version
node scripts/lesson49-walkthrough.cjs
```

No npm installation, build, account, credentials, network, cloud, Git metadata or service is needed. The script resolves its own repo path, so it also works from another working directory. It creates a unique folder only under `reports/lesson49-*`; inspect its `record.json` and individual logs. Do not replace the original fixture or receipt to make an unexpected result pass.

## Supplied handoff

- Start page: this file. Runner: `scripts/lesson49-walkthrough.cjs`.
- Stored artifact: `fixtures/lesson49/stored-result.json`.
- Separately recorded expected identity: `fixtures/lesson49/receipt.json`.
- Source `aaaa…` and lock `bbbb…` are explicitly synthetic identifiers, not Git commits or real dependency evidence. The receipt's SHA-256 pins the fixture bytes; it is not signed provenance or an approval.
- Allowed target: a newly created local reports subfolder only. No hosted target exists. Access: read course files and write local reports; no reviewer/admin/cloud access needed.

## Expected observations

The command exits 0 only after **12** expected outcomes:

| Case | Child exit | Required observation |
|---|---:|---|
| stored-copy | 0 | Stored byte checksum, source and 800-cent smoke result match |
| tampered-copy | 1 | `checksum mismatch` after changing the copy only |
| wrong-source | 1 | `source or business smoke check failed` |
| failed-smoke | 1 | Matching checksum is insufficient: 700-cent result fails business check |
| missing-artifact | 1 | `ENOENT`, no fabricated replacement |
| gate-clean | 0 | `PASS:` |
| gate-failed-test | 1 | `BLOCK:` |
| gate-missing-report | 1 | `BLOCK:` |
| gate-critical | 1 | `BLOCK:` |
| gate-wrong-source | 1 | `BLOCK:` |
| broken-assertion | 1 | `ERR_ASSERTION`, actual 4 versus expected 5 |
| restored-original-copy | 0 | Original stored bytes verify again without a rebuild |

Final text: `OFFLINE_REHEARSAL_PASS: 12 expected outcomes; hosted lesson49 INCOMPLETE`.
Unexpected command status, timeout, missing diagnostic or changed source fixture stops the run. Logs for completed probes remain available; no successful record is written for an incomplete run.

## Map back to the original eight conditions

1. **Start-here:** local path and command are reproducible; independent operator navigation is still an observation to record, not a claim made by this script.
2. **Safe access:** no secret required locally; repository role, target access and reviewer identity remain untested hosted.
3. **Trigger/inputs:** fixed offline runner and synthetic receipt; no real workflow dispatch observed.
4. **Stored artifact:** fixture copied without rebuilding; not a tested hosted build.
5. **Integrity:** local negative and positive comparisons are retained; authentic hosted source/run/artifact identity remains unresolved.
6. **Review:** no reviewer approval observed or simulated as approved.
7. **Failure/recovery:** deterministic errors, STOP, restore original bytes and retest are observable locally; schema compatibility and service recovery remain untested.
8. **Record:** local records separate outcomes from unperformed checks. Add operator role, time, docs revision and observed log paths to your worksheet; never invent hosted links.

Keep the original lesson 49 checklist's eight-condition rule unchanged. This rehearsal earns no automatic hosted score and cannot satisfy its complete acceptance rule. Full result remains **INCOMPLETE** until separately authorized evidence exists for the real workflow, access, review, deployment and independent operator. The same course owner running this command is not an independent fresh operator.
