import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
test('catalog contains 21 unique skill records',()=>{
  const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
  assert.equal(ids.length,21);
  assert.equal(new Set(ids).size,21);
});
test('all 21 published Agensi skill URLs are present and unique',()=>{
  const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
  assert.equal(urls.length,21);
  assert.equal(new Set(urls).size,21);
});
test('all 21 creator catalogue entries are present',()=>{
  for(const id of ['atlas-csv-auditor','industrial-capa-intelligence','finance-workflow','guardai-appsec','java-patterns','scr-financial','soundgraph','industrial-quality-governance-pt','geo-explorer','tozato-quality-intelligence','mysql-specialist','hr-analytics','ats-resume-auditor','industrial-quality-governance','payment-fraud-streaming','cobrancas-n8n','atlas-sales','editorial-ebook','playwright-qa-architect','game-copilot-architect','tozato-ai-core-demo']) {
    assert.ok(source.includes("id:'"+id+"'"),id+' missing');
  }
});
test('Tozato AI Core Demo uses the existing Software Engineering category and official listing',()=>{
  const row=source.split("id:'tozato-ai-core-demo'")[1].split('},')[0];
  assert.ok(row.includes("category:'Software Engineering'"));
  assert.ok(row.includes("url:'https://www.agensi.io/skills/tozato-ai-core-demo'"));
  assert.ok(row.includes("price:'US$ 30'"));
});
test('confirmed listing prices are represented accurately',()=>{
  for(const [id,price] of [['atlas-csv-auditor','US$ 20'],['industrial-capa-intelligence','US$ 19,90'],['payment-fraud-streaming','US$ 25'],['cobrancas-n8n','US$ 30'],['atlas-sales','US$ 7'],['playwright-qa-architect','US$ 18'],['tozato-ai-core-demo','US$ 30']]){
    const row=source.split("id:'"+id+"'")[1].split('},')[0];
    assert.ok(row.includes("price:'"+price+"'"),id+' price mismatch');
  }
});
