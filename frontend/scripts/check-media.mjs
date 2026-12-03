import { readFileSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'

for (const dir of ['public', 'dist']) {
  const logo = readFileSync(dir + '/images/company/logo.png')
  assert.equal(logo.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.ok(logo.length < 200_000)
  for (let i = 1; i <= 5; i++) {
    for (const size of [480, 960]) {
      const path = dir + '/images/company/project' + i + '-' + size + '.webp'
      const data = readFileSync(path)
      assert.equal(data.toString('ascii', 0, 4), 'RIFF')
      assert.equal(data.toString('ascii', 8, 12), 'WEBP')
      assert.ok(statSync(path).size < 150_000)
    }
  }
}
assert.ok(!readFileSync('src/config/company.ts', 'utf8').includes('https://hewadimtiaz.com/project'))
console.log('All local company images exist in source and production output and meet byte budgets.')
