import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/data/skills.ts',import.meta.url),'utf8');
const ids=[...source.matchAll(/id:'([^']+)'/g)].map(x=>x[1]);
const urls=[...source.matchAll(/url:'(https:\/\/www\.agensi\.io\/skills\/[^']+)'/g)].map(x=>x[1]);
if(ids.length!==19||new Set(ids).size!==19) throw new Error('Catálogo inválido: esperado 19 IDs únicos.');
if(urls.length!==17||new Set(urls).size!==17) throw new Error('Catálogo inválido: esperado 17 URLs oficiais únicas do perfil.');
for(const id of ['atlas-csv-auditor','industrial-capa-intelligence','playwright-qa-architect','payment-fraud-streaming','cobrancas-n8n','atlas-sales']) if(!ids.includes(id)) throw new Error('Registro obrigatório ausente: '+id);
console.log('Catalog integrity OK: 19 records, 17 unique official Agensi skill URLs, 2 profile-linked recent additions.');
