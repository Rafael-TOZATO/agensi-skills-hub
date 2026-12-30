<div align="center">

# 🚀 Agensi Skills Hub — Agent Skills & Quality Gates

### Arquiteturas executáveis, automações em produção e governança técnica por **Rafael Ornelas Tozato**
`Privacy-First` · `Offline-First` · `Streaming & CDC` · `BI & KPIs` · `MCP / Agent Ready`

![Banner Agensi Skills Hub](./banner-agensi-skill.gif)

[![Agensi.io](https://img.shields.io/badge/Agensi.io-Creator%20Hub-0f172a?style=for-the-badge)](https://www.agensi.io/creators/rafael-ornelas-tozato)
[![GitHub](https://img.shields.io/badge/GitHub-Rafael--TOZATO-181717?style=for-the-badge&logo=github)](https://github.com/Rafael-TOZATO)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://agensi-skills-hub.vercel.app)

</div>

## 1. Visão geral

O **Agensi Skills Hub** é uma vitrine independente para centralizar as skills, ferramentas e publicações de Rafael Ornelas Tozato no ecossistema Agensi.io. O catálogo apresenta **21 ferramentas** com links individuais de publicação na Agensi.io, conferidos a partir do perfil do criador e das URLs oficiais cadastradas.

As 21 ferramentas possuem acesso individual. O catálogo mantém os links oficiais de publicação e não utiliza links genéricos para substituir páginas de skills.

## 2. Catálogo por frente de atuação

| Skill | Área | Acesso |
|---|---|---|
| Atlas Sales Intelligence — Analisador de CSV e Auditor de KPI | BI e análise comercial | [Publicação](https://www.agensi.io/skills/atlas-sales-intelligence-csv-analyzer-kpi-auditor) |
| Inteligência CAPA Industrial \| Governança da Qualidade 4.0 | Qualidade e governança | [Publicação](https://www.agensi.io/skills/industrial-capa-intelligence-governan-a-da-qualidade-4-0) |
| Playwright QA Architect \| Automação E2E e OpenAPI | QA e engenharia de software | [Publicação](https://www.agensi.io/skills/playwright-qa-architect-automa-o-e2e-e-openapi) |
| Game Copilot Architect | Engenharia de software e jogos | [Publicação](https://www.agensi.io/skills/game-copilot-architect) |
| Tozato AI Core Demo — Engenharia 4.0 e Inteligência Artificial | Engenharia de software e IA aplicada | [Publicação](https://www.agensi.io/skills/tozato-ai-core-demo) |
| Oficina Editorial de E-books | Produtividade e conteúdo | [Publicação](https://www.agensi.io/skills/oficina-editorial-de-e-books) |
| Finance Workflow Skill — RPA, n8n e Gemini | Automação financeira | [Publicação](https://www.agensi.io/skills/finance-workflow-skill-rpa-n8n-gemini) |
| GuardAI AppSec | Segurança de aplicações | [Publicação](https://www.agensi.io/skills/guardai-appsec) |
| Arquiteto de Padrões de Projeto Java | Engenharia de software | [Publicação](https://www.agensi.io/skills/arquiteto-de-padr-es-de-projeto-java) |
| SCR Financial Intelligence | Inteligência financeira | [Publicação](https://www.agensi.io/skills/scr-financial-intelligence) |
| SoundGraph Music Recommender | Dados e recomendação | [Publicação](https://www.agensi.io/skills/soundgraph-music-recommender) |
| Industrial Quality Governance 4.0 \| Governança da Qualidade | Qualidade industrial | [Publicação](https://www.agensi.io/skills/industrial-quality-governance-4-0-governan-a-da-qualidade) |
| GEO EXPLORER \| Trilhas de Aprendizagem com MCP | Aprendizagem e produtividade | [Publicação](https://www.agensi.io/skills/geo-explorer-assistente-de-trilhas-de-aprendizagem-com-mcp) |
| TOZATO QUALITY INTELLIGENCE | Inteligência da qualidade | [Publicação](https://www.agensi.io/skills/tozato-quality-intelligence) |
| Especialista em Banco de Dados MySQL | Dados e bancos | [Publicação](https://www.agensi.io/skills/especialista-em-banco-de-dados-mysql) |
| HR Analytics Workforce Intelligence | Analytics de RH | [Publicação](https://www.agensi.io/skills/hr-analytics-workforce-intelligence) |
| ATS Resume Match & Optimization Auditor | RH e recrutamento | [Publicação](https://www.agensi.io/skills/ats-resume-match-optimization-auditor) |
| Industrial Quality Governance 4.0 | Governança industrial | [Publicação](https://www.agensi.io/skills/industrial-quality-governance-4-0) |
| Pipeline de Pagamentos em Tempo Real e Detecção de Fraudes | Dados e antifraude | [Publicação](https://www.agensi.io/skills/pipeline-de-pagamentos-em-tempo-real-e-detec-o-de-fraudes) |
| Cobranças Inteligentes com n8n | Automação financeira | [Publicação](https://www.agensi.io/skills/cobran-as-inteligentes-com-n8n) |
| Inteligência de Vendas Atlas \| Dashboard de KPIs de Vendas | BI e vendas | [Publicação](https://www.agensi.io/skills/atlas-sales-intelligence-dashboard-de-kpis-de-vendas) |

## 3. Stack e arquitetura

- React 19, TypeScript 5, Vite 6 e Lucide React.
- Catálogo centralizado em `src/data/skills.ts`.
- Busca textual, filtros por área, destaques e layout responsivo.
- Banner animado preservado em `banner-agensi-skill.gif`.
- Links externos com isolamento de contexto e metadados Open Graph.

## 4. Governança e qualidade

- `SKILL.md` e `AGENTS.md` definem escopo, critérios e limites.
- Verificação automatizada de 21 IDs e 21 URLs oficiais únicas.
- Typecheck, lint, testes automatizados e build de produção.
- Nenhuma credencial ou variável privada deve ser versionada.

## 5. Execução local

```bash
npm install
npm run dev
npm run verify
```

## 6. Links oficiais

- [Perfil Agensi.io](https://www.agensi.io/creators/rafael-ornelas-tozato)
- [Aplicação publicada](https://agensi-skills-hub.vercel.app/)
- [Repositório GitHub](https://github.com/Rafael-TOZATO/agensi-skills-hub)
