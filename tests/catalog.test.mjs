import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
test('catalog contains 20 unique skill records',()=>{
  const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
  assert.equal(ids.length,20);
  assert.equal(new Set(ids).size,20);
});
test('all 20 published Agensi skill URLs are present and unique',()=>{
  const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
  assert.equal(urls.length,20);
  assert.equal(new Set(urls).size,20);
});
test('all 20 creator screenshot entries are present',()=>{
  for(const id of ['atlas-csv-auditor','industrial-capa-intelligence','finance-workflow','guardai-appsec','java-patterns','scr-financial','soundgraph','industrial-quality-governance-pt','geo-explorer','tozato-quality-intelligence','mysql-specialist','hr-analytics','ats-resume-auditor','industrial-quality-governance','payment-fraud-streaming','cobrancas-n8n','atlas-sales','editorial-ebook','playwright-qa-architect','game-copilot-architect']) {
    assert.ok(source.includes("id:'"+id+"'"),id+' missing');
  }
});
test('confirmed listing prices are represented accurately',()=>{
  for(const [id,price] of [['atlas-csv-auditor','US$ 20'],['industrial-capa-intelligence','US$ 19,90'],['payment-fraud-streaming','US$ 25'],['cobrancas-n8n','US$ 30'],['atlas-sales','US$ 7'],['playwright-qa-architect','US$ 18']]){
    const row=source.split("id:'"+id+"'")[1].split('},')[0];
    assert.ok(row.includes("price:'"+price+"'"),id+' price mismatch');
  }
});
