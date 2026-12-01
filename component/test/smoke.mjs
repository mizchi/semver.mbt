import assert from 'node:assert/strict';
import { semver } from '../build/gen/semver.js';

assert.equal(semver.parseVersion('2.3.4-alpha.1+build'), '2.3.4-alpha.1+build');
assert.equal(semver.compareVersions('1.0.0-alpha', '1.0.0'), -1);
assert.equal(semver.incrementVersion('1.2.3', 'minor'), '1.3.0');
assert.equal(semver.isPrerelease('1.2.3-beta'), true);
assert.equal(semver.parseVersion('bad version'), '');
