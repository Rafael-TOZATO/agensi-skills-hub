import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
test('catalog contains 19 unique skill records',()=>{
  const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
  assert.equal(ids.length,19);
  assert.equal(new Set(ids).size,19);
});
test('17 published Agensi skill URLs are present and unique',()=>{
  const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
  assert.equal(urls.length,17);
  assert.equal(new Set(urls).size,17);
});
test('new catalogue entries from the latest creator screenshots are present',()=>{
  assert.ok(source.includes("id:'atlas-csv-auditor'"));
  assert.ok(source.includes("id:'industrial-capa-intelligence'"));
});
test('confirmed listing prices are represented accurately',()=>{
  for(const [id,price] of [['atlas-csv-auditor','US$ 20'],['industrial-capa-intelligence','US$ 19,90'],['payment-fraud-streaming','US$ 8'],['cobrancas-n8n','US$ 8'],['atlas-sales','US$ 7'],['playwright-qa-architect','US$ 9']]){
    const row=source.split("id:'"+id+"'")[1].split('},')[0];
    assert.ok(row.includes("price:'"+price+"'"),id+' price mismatch');
  }
});
