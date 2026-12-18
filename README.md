<div align="center">

# Agensi Skills Hub

**Catálogo independente de Agent Skills, automações e governança técnica por Rafael Ornelas Tozato**

[![Agensi Creator](https://img.shields.io/badge/Agensi.io-Creator%20Hub-0f172a?style=for-the-badge)](https://www.agensi.io/creators/rafael-ornelas-tozato)
[![GitHub](https://img.shields.io/badge/GitHub-Rafael--TOZATO-181717?style=for-the-badge&logo=github)](https://github.com/Rafael-TOZATO)
[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Vite-2563eb?style=for-the-badge)](#arquitetura-e-governança)
[![Quality Gates](https://img.shields.io/badge/Governance-SKILL.md%20%2B%20AGENTS.md-16a34a?style=for-the-badge)](#arquitetura-e-governança)

![Banner Agensi Skills Hub](./banner-agensi-skills-hub.gif)

</div>

## Visão Geral

O **Agensi Skills Hub** centraliza a vitrine técnica das skills publicadas na **Agensi.io**, com foco em reprodutibilidade, *quality gates*, isolamento de segredos (`.env`) e compatibilidade com agentes (Claude Code, Codex CLI, Gemini CLI, Cursor, OpenClaw e GitHub Copilot)[cite: 8, 9].

> **Nota de auditoria:** o catálogo público atual na Agensi.io conta com **3 skills ativas** listadas abaixo; caso a interface web exiba curadoria ou rascunhos adicionais, mantenha a contagem sincronizada com o perfil oficial[cite: 9, 10, 11].

## Skills em Destaque no Catálogo

| Skill | Faixa | Escopo Principal | Link |
| :--- | :---: | :--- | :--- |
| **Real-Time Payment Fraud Detection & Streaming** | `$8` | Pipelines em tempo real com PostgreSQL CDC, Avro, Flink SQL e ACLs | [Ver skill](https://www.agensi.io/skills/real-time-payment-fraud-detection-streaming) |
| **Cobranças Inteligentes com n8n** | `$8` | Automação de cobrança com n8n, Google Sheets e Gmail | [Ver skill](https://www.agensi.io/skills/cobran-as-inteligentes-com-n8n) |
| **Atlas Sales Intelligence \| Dashboard de KPIs de Vendas** | `$7` | Dashboard em React, TypeScript, Tailwind CSS e Vite com exportação CSV | [Ver skill](https://www.agensi.io/skills/atlas-sales-intelligence-dashboard-de-kpis-de-vendas) |

## Arquitetura e Governança

- **Contratos de agente:** `SKILL.md` e `AGENTS.md` definindo entradas, fluxo, critérios de validação e limites de escopo[cite: 8].
- **Segurança:** exclusão estrita de `.env` e credenciais via `.gitignore`, além de checagens estáticas antes de publicar[cite: 8, 10].
- **UI & Build:** estrutura em React, TypeScript e Vite com tema escuro, filtros, busca textual e suporte a acessibilidade/movimento reduzido[cite: 7].
## Stack
React 19 · TypeScript 5 · Vite 6 · Lucide React · CSS responsivo.

## Execução
```bash
npm install
npm run dev
```

## Quality gates
```bash
npm run verify
```
O pipeline executa verificação de integridade do catálogo, TypeScript, testes automatizados e build de produção.

## Publicações com preço informado
| Skill | Preço publicado |
|---|---:|
| Playwright QA Architect | US$ 9 |
| Real-Time Payment Fraud Detection & Streaming | US$ 8 |
| Cobranças Inteligentes com n8n | US$ 8 |
| Atlas Sales Intelligence | US$ 7 |

## Deploy
Projeto Vite preparado para Vercel. Build: `npm run build`. Diretório de saída: `dist`.

## 📬 CONTATOS E PERFIS

💻 **PROJECTS & PORTFOLIOS**
- **App Ecosystem / Dev Hub:**<br>https://tozato-ai-core.vercel.app
- **Rafael Tozato | Hub Profissional:**<br>https://rafael-tozato-hub.vercel.app

🧩 **AGENSI.IO**
- **Creator:**<br>https://www.agensi.io/creators/rafael-ornelas-tozato

🐙 **CODES & REPOSITORIES**
- **GitHub:**<br>https://github.com/Rafael-TOZATO

✍️ **ARTICLES & PUBLICATIONS**
- **Medium:**<br>https://medium.com/@ornelas.tozato
- **DEV Community:**<br>https://dev.to/rafaeltozato

🪟 **MICROSOFT LEARN**
- **Perfil:**<br>https://learn.microsoft.com/pt-br/users/rafaelornelastozato-2209

💼 **LINKEDIN**
- **Perfil Profissional:**<br>https://www.linkedin.com/in/rafaeltozato81

📬 **CONTACT**
- **E-mail:**<br>ornelas.tozato@gmail.com

## Deploy
Projeto Vite preparado para Vercel. Build: `npm run build`. Diretório de saída: `dist`.
