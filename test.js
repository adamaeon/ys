'use strict';

const ys = require('./index.js');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.error(`  ✗ ${message}`);
    failed++;
  }
}

console.log('Running ys tests...\n');

// init()
console.log('init()');
const result = ys.init();
assert(result === true, 'init() returns true');

// info()
console.log('\ninfo()');
const info = ys.info();
assert(typeof info === 'object', 'info() returns an object');
assert(info.name === 'ys', 'info().name is "ys"');
assert(typeof info.version === 'string', 'info().version is a string');
assert(info.author === 'adamaeon', 'info().author is "adamaeon"');
assert(info.license === 'MPL-2.0', 'info().license is "MPL-2.0"');
assert(typeof info.repository === 'string', 'info().repository is a string');

// version matches package.json
console.log('\nversion');
const pkg = require('./package.json');
assert(ys.version === pkg.version, 'module version matches package.json version');

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
