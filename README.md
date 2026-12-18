# Agensi Skills Hub

![Banner animado](./banner-agensi-skills-hub.gif)

Catálogo independente das skills publicadas por Rafael Ornelas Tozato na Agensi.io. Aplicação construída com React, TypeScript e Vite, com identidade visual própria, tema escuro, navegação responsiva e foco em acesso direto às publicações oficiais.

## Funcionalidades
- Catálogo de 17 skills com links individuais para a Agensi.io.
- Busca textual por título, resumo, categoria e tags.
- Filtros por área de atuação.
- Seção de destaques e acesso ao perfil do criador.
- Links para GitHub, Medium e Dev.to.
- Banner GIF mantido no repositório.
- Metadados Open Graph e Twitter para compartilhamento.
- Acessibilidade básica, navegação por teclado e respeito a movimento reduzido.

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

Os demais cards não exibem preço quando ele não foi informado.

## Links
- [Perfil do criador na Agensi.io](https://www.agensi.io/creators/rafael-ornelas-tozato)
- [GitHub](https://github.com/Rafael-TOZATO)
- [Medium](https://medium.com/@ornelas.tozato)
- [Dev.to](https://dev.to/rafaeltozato)

## Deploy
Projeto Vite preparado para Vercel. Build: `npm run build`. Diretório de saída: `dist`.
