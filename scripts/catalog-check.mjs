import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
if(ids.length!==20||new Set(ids).size!==20) throw new Error('Catálogo inválido: esperado 20 IDs únicos.');
if(urls.length!==20||new Set(urls).size!==20) throw new Error('Catálogo inválido: esperado 20 URLs oficiais únicas.');
for(const id of ['atlas-csv-auditor','industrial-capa-intelligence','game-copilot-architect','finance-workflow','guardai-appsec','playwright-qa-architect','payment-fraud-streaming','cobrancas-n8n','atlas-sales']) if(!ids.includes(id)) throw new Error('Registro obrigatório ausente: '+id);
console.log('Catalog integrity OK: 20 records, 20 unique official Agensi skill URLs.');
