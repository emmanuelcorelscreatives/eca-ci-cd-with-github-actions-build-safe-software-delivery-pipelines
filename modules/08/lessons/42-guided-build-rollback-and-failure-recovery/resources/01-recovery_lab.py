CI/CD with GitHub Actions: Build Safe Software Delivery Pipelines — Lesson 42: Guided build: Rollback and failure recovery
Resource: recovery_lab.py
Purpose: Self-contained, isolated rollback exercise with stored release files, a bad deployment, compatibility preflight, a recorded decision, and before-and-after evidence.

import hashlib
import json
import os
import shutil
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path('rollback-lab')
ARCHIVE = ROOT / 'archive'
TARGET = ROOT / 'target' / 'release.json'
EVIDENCE = ROOT / 'evidence'


def stamp():
    return datetime.now(timezone.utc).isoformat()


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def write(path, value):
    path.write_text(json.dumps(value, indent=2, sort_keys=True) + '\n', encoding='utf-8')


def show(value):
    print(json.dumps(value, indent=2, sort_keys=True))


def fail(message):
    raise SystemExit(message)


def artifact(version):
    return ARCHIVE / (version + '.json')


def manifest():
    return read(ARCHIVE / 'manifest.json')


def preflight(version, save=False):
    entries = manifest()
    if version not in entries:
        fail('Release is not in the stored archive')
    path = artifact(version)
    if not path.is_file():
        fail('Stored release file is missing')
    release = read(path)
    schema = read(ROOT / 'data.json')['schema']
    actual = digest(path)
    checksum_ok = actual == entries[version] and release['version'] == version
    compatible = release['min_schema'] <= schema <= release['max_schema']
    result = {'time': stamp(), 'release': version, 'archive_sha256': actual,
              'recorded_sha256': entries[version], 'data_schema': schema,
              'checksum_ok': checksum_ok, 'schema_compatible': compatible,
              'eligible': checksum_ok and compatible}
    if save:
        write(EVIDENCE / 'preflight.json', result)
    show(result)
    return result


def check(stage):
    if stage not in ('baseline', 'failure', 'restored'):
        fail('Check stage must be baseline, failure, or restored')
    if (EVIDENCE / (stage + '.json')).exists():
        fail('Check record already exists; leave prior evidence intact')
    release = read(TARGET)
    schema = read(ROOT / 'data.json')['schema']
    health = release['health'] == 'ok'
    checkout = release['checkout_total'] == 20
    compatible = release['min_schema'] <= schema <= release['max_schema']
    result = {'time': stamp(), 'stage': stage, 'version': release['version'],
              'target_sha256': digest(TARGET), 'data_schema': schema,
              'health_passed': health, 'checkout_total': release['checkout_total'],
              'checkout_passed': checkout, 'schema_compatible': compatible,
              'passed': health and checkout and compatible}
    write(EVIDENCE / (stage + '.json'), result)
    show(result)
    if not result['passed']:
        raise SystemExit(1)


def deploy(version):
    if version not in ('1.0.0', '1.1.0'):
        fail('Choose a stored release')
    if version == '1.1.0':
        baseline = EVIDENCE / 'baseline.json'
        if not baseline.exists() or not read(baseline)['passed']:
            fail('Capture a passing baseline first')
        if (EVIDENCE / 'failure.json').exists():
            fail('Candidate deployment has already been exercised')
        record = EVIDENCE / 'candidate-action.json'
    else:
        decision_path = EVIDENCE / 'decision.json'
        if not decision_path.exists():
            fail('Record a rollback decision first')
        decision = read(decision_path)
        if decision['selected_release'] != version or decision['from_sha256'] != digest(TARGET):
            fail('Target no longer matches the recorded decision')
        record = EVIDENCE / 'rollback-action.json'
    if record.exists():
        fail('Deployment action already recorded')
    gate = preflight(version)
    if not gate['eligible']:
        fail('Stored release failed integrity or data compatibility preflight')
    before = digest(TARGET)
    temporary = TARGET.with_suffix('.new')
    shutil.copyfile(artifact(version), temporary)
    if digest(temporary) != gate['archive_sha256']:
        temporary.unlink()
        fail('Copied file differs from stored release')
    os.replace(temporary, TARGET)
    action = {'time': stamp(), 'release': version, 'from_sha256': before,
              'archive_sha256': gate['archive_sha256'],
              'target_sha256_after': digest(TARGET),
              'data_schema': gate['data_schema']}
    write(record, action)
    show(action)


def report():
    baseline = read(EVIDENCE / 'baseline.json')
    failure = read(EVIDENCE / 'failure.json')
    decision = read(EVIDENCE / 'decision.json')
    action = read(EVIDENCE / 'rollback-action.json')
    restored = read(EVIDENCE / 'restored.json')
    gate = read(EVIDENCE / 'preflight.json')
    good_sha = manifest()['1.0.0']
    complete = (baseline['passed'] and baseline['version'] == '1.0.0'
                and baseline['target_sha256'] == good_sha
                and failure['version'] == '1.1.0'
                and failure['health_passed'] and not failure['checkout_passed']
                and decision['selected_release'] == '1.0.0'
                and bool(decision['reason'].strip())
                and decision['from_sha256'] == failure['target_sha256']
                and decision['selected_sha256'] == good_sha
                and gate['eligible'] and gate['archive_sha256'] == good_sha
                and action['from_sha256'] == failure['target_sha256']
                and action['archive_sha256'] == good_sha
                and action['target_sha256_after'] == good_sha
                and restored['passed'] and restored['version'] == '1.0.0'
                and restored['target_sha256'] == good_sha
                and digest(TARGET) == good_sha
                and restored['data_schema'] == gate['data_schema'])
    result = {'time': stamp(), 'recovery_record_complete': complete,
              'selected_release': decision['selected_release'],
              'restored_sha256': restored['target_sha256'],
              'data_limitation': 'Schema 1 remained unchanged; no data migration was exercised.',
              'evidence': ['baseline.json', 'candidate-action.json', 'failure.json',
                           'preflight.json', 'decision.json', 'rollback-action.json',
                           'restored.json']}
    write(EVIDENCE / 'report.json', result)
    show(result)
    if not complete:
        raise SystemExit(1)


def main():
    command = sys.argv[1] if len(sys.argv) > 1 else ''
    if command == 'init':
        if len(sys.argv) != 2:
            fail('Usage: python3 recovery_lab.py init')
        ROOT.mkdir(exist_ok=False)
        ARCHIVE.mkdir()
        TARGET.parent.mkdir()
        EVIDENCE.mkdir()
        releases = [
            {'version': '1.0.0', 'min_schema': 1, 'max_schema': 1,
             'health': 'ok', 'checkout_total': 20},
            {'version': '1.1.0', 'min_schema': 1, 'max_schema': 1,
             'health': 'ok', 'checkout_total': 19},
        ]
        for release in releases:
            write(artifact(release['version']), release)
        write(ARCHIVE / 'manifest.json',
              {item['version']: digest(artifact(item['version'])) for item in releases})
        write(ROOT / 'data.json', {'schema': 1})
        shutil.copyfile(artifact('1.0.0'), TARGET)
        show({'archive': str(ARCHIVE), 'target': str(TARGET),
              'evidence': str(EVIDENCE), 'initial_release': '1.0.0'})
    elif command == 'check' and len(sys.argv) == 3:
        check(sys.argv[2])
    elif command == 'inspect' and len(sys.argv) == 2:
        show({'target_version': read(TARGET)['version'],
              'target_sha256': digest(TARGET), 'data_schema': read(ROOT / 'data.json')['schema'],
              'stored_release_sha256': manifest()})
    elif command == 'preflight' and len(sys.argv) == 3:
        if not preflight(sys.argv[2], save=True)['eligible']:
            raise SystemExit(1)
    elif command == 'decide' and len(sys.argv) == 4:
        if (EVIDENCE / 'decision.json').exists():
            fail('Decision already recorded')
        baseline = read(EVIDENCE / 'baseline.json')
        failure = read(EVIDENCE / 'failure.json')
        gate = read(EVIDENCE / 'preflight.json')
        version, reason = sys.argv[2], sys.argv[3]
        if (not baseline['passed'] or failure['passed'] or not reason.strip()
                or failure['target_sha256'] != digest(TARGET)
                or version != '1.0.0' or not gate['eligible']
                or gate['release'] != version
                or gate['archive_sha256'] != digest(artifact(version))
                or gate['data_schema'] != read(ROOT / 'data.json')['schema']):
            fail('Failure record or rollback preflight does not support this decision')
        decision = {'time': stamp(), 'selected_release': version, 'reason': reason,
                    'from_sha256': digest(TARGET),
                    'selected_sha256': gate['archive_sha256'],
                    'data_schema': gate['data_schema']}
        write(EVIDENCE / 'decision.json', decision)
        show(decision)
    elif command == 'deploy' and len(sys.argv) == 3:
        deploy(sys.argv[2])
    elif command == 'report' and len(sys.argv) == 2:
        report()
    else:
        fail('Commands: init | check baseline|failure|restored | inspect | preflight VERSION | decide VERSION REASON | deploy VERSION | report')


if __name__ == '__main__':
    main()


Verified course plan date: 2026-11-04