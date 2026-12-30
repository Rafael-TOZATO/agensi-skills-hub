import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
if(ids.length!==21||new Set(ids).size!==21) throw new Error('Catálogo inválido: esperado 21 IDs únicos.');
if(urls.length!==21||new Set(urls).size!==21) throw new Error('Catálogo inválido: esperado 21 URLs oficiais únicas.');
for(const id of ['atlas-csv-auditor','industrial-capa-intelligence','game-copilot-architect','finance-workflow','guardai-appsec','playwright-qa-architect','payment-fraud-streaming','cobrancas-n8n','atlas-sales','tozato-ai-core-demo']) if(!ids.includes(id)) throw new Error('Registro obrigatório ausente: '+id);
console.log('Catalog integrity OK: 21 records, 21 unique official Agensi skill URLs.');
