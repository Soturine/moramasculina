# Adaptive engineering and evaluation review — moramasculina

2026-12-15 | Documentary review / PROPOSED / tests NOT_RUN. Scope: repository entrypoint and open PR metadata; not a full source, runtime or security audit. No change to existing release/requirements.

## Observed baseline
README.md: recovered public preview from source map, Vite scaffold, recovered assets, explicit rights/content/SEO review before launch.

## Method selection and rationale
Use characterization and visual regression for recovery fidelity, human-centered catalog UX and BDD-style contact journeys; use lightweight build/link/accessibility checks and verified asset provenance. No elaborate DDD/TDD for static storefront; incremental changes to real product needs.

## Candidate qualification scenarios
Compare recovered reference with browser build at mobile/desktop, verify navigation/category/product/contact destination and keyboard. Replace unauthorized/demo imagery only with approved assets; confirm data source, links and domain before launch. A visually different but valid responsive layout may pass functional acceptance.

## Boundaries and next evidence
Preserve recovery/original and manifests, never commit raw capture secrets or unapproved images. No checkout or production publish, no invented store facts. Current dependencies/SEO/platform requirements researched before change.

## Adaptive lifecycle decision
Before material discovery, development, audit, correction or promotion inspect actual code, requirements, tests, prior decisions and risk. Compare current approach, alternative approaches (including novel ones), hybrid and simplification/no change. Research up-to-date primary sources when it can change a material decision; record date/version, evidence, fit, cost and limitations; if unavailable or unauthorized say so. No fixed methodology registry, mandatory TDD or indiscriminate removal of deterministic checks. Audit whether tests protect a capability or essential contract; accept alternate valid solutions; preserve approved criteria/frozen regressions, test negative and benign controls, distinguish real execution from mock, and qualify the grader. Reassess when evidence changes. Use the smallest sufficient process; no new dependencies, universal gate or metric-count target. All proposed examples NOT_RUN.

## Research leads (recheck at adoption)
- https://www.w3.org/WAI/test-evaluate/
- https://csrc.nist.gov/Projects/ssdf

## Storefront evidence and proportional review (NOT_RUN)

Locate the current page, catalogue source and asset provenance before proposing changes. A fictional product entry with approved placeholder image and contact link should be navigable on mobile/desktop, preserve displayed facts, and not invent stock, price or checkout. Compare valid alternate layout by task completion, keyboard focus and readable labels; broken link/image and misleading unavailable item are negative controls. Use owner-approved assets only, record revision/browser/observed link destination, and keep deployment and actual customer communications out of this PR. [W3C WAI](https://www.w3.org/WAI/test-evaluate/).

### Auditoria de recuperação e autorização de publicação (2026-12-15)

Baseline `ae6ee530fba895a0b8e9e1a969a77f8a3b31af0a`, 45 blobs. [README.md](https://github.com/Soturine/moramasculina/blob/ae6ee530fba895a0b8e9e1a969a77f8a3b31af0a/README.md) registra recuperação de source map, original preservado em recovery/original-src, adaptação a Vite, assets demonstrativos locais com manifesto/hash, HAR mantido fora do repo, canonical/SEO e direitos pendentes. Não tratar recuperação visual como publicação oficial ou licença. Preservar original e separar futura edição.

Critérios de evolução: construir/validar rotas em ambiente local, conferir diferenças funcionais e visuais com referência autorizada, revisar fallback SPA em hospedagem escolhida, canonical e dados comerciais; exigir aprovação de imagens/links antes de publicação. Testes de jornada e acessibilidade (teclado, layout responsivo, catálogo/detalhe/contato) podem aceitar diferentes implementações, desde que comportamento e conteúdo aprovados sejam preservados. Não testar clicando em contato real nem expor HAR, dados ou credenciais. Usar dados fictícios. Comparar manutenção do scaffold atual com melhorias locais ou outro stack apenas se necessidade comprovada; não obrigar framework de testes extenso para conteúdo estático. [Vite](https://vite.dev/guide/), [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/). Nenhum build/deploy executado. NOT_RUN.
