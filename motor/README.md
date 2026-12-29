# Motor comum dos quizzes (fontes)

Todos os quizzes do site são gerados a partir daqui. **As correções fazem-se nestes ficheiros, não nos index.html publicados**, porque esses são reescritos a cada publicação e as alterações feitas lá perdem-se.

## Como usar
- `python3 motor/build.py <app>` gera `motor/out/<app>/index.html`.
  - apps: portugal, mundo, artes, ciencias, musica, cinema, historia, desporto, cultura, diario
  - sem argumentos, gera todas
- Copia o resultado para a pasta publicada: portugal → raiz (`index.html`), diario → `diario/`, as outras → `<app>/`.
- Sobe a versão no `sw.js` dessa pasta (ex.: `gw-v6` → `gw-v7`) e copia o mesmo `sw.js` para `motor/apps/<app>/sw.js`.
- Os packs diários do Quiz do dia (`diario/d/`, `diario/c/`) não são gerados aqui.

## Estrutura
- `core/` tem o código comum: ecrãs (`head.part`, `body.part`) e jogo (`game_c.js`, `_head.js`, `_prog.js`, `_mk.js`, `_tail.js`).
  - `__P__` é o prefixo da app (gp, gw, ga, gc, gm, gf, gh, gs, gk).
  - `@@SLOT ficheiro#n@@` marca linhas que mudam de app para app. Cada `apps/<app>/slots.json` tem o conteúdo de cada slot, como lista de linhas.
- `apps/<app>/` é o que é próprio de cada app:
  - `dados.js` tem os dados (uma fotografia com as correções todas)
  - `_topics.js` e `_arts.js` (ou `game_a.js` e `game_b.js` no Mundo e no Portugal) têm as perguntas
  - `game_d.js` é a enciclopédia
  - também ficam aqui `i18n*.js`, `sw.js` e `manifest.webmanifest`
- `apps/diario/` tem o Quiz do dia completo (lógica própria).
- `shared/` tem o código partilhado com o Quiz do dia e o hub (`q_shared.js`, `q_i18n.js`).
- `tools/` tem os scripts que criaram o motor e o redesenho (histórico).

## Dados
- Para corrigir um item (nome, resposta, faixa Deezer…), edita `apps/<app>/dados.js`, ou `_topics.js` se for a lógica da pergunta.
- `data_gerar*.py` só funcionam no computador com as fontes originais (Wikidata, Deezer…).

## Histórico
- 28/12/2026: criado o motor. As 9 apps saíam iguais, byte a byte, ao que estava publicado (com as correções dos outros chats).
- 28/12/2026: redesenho nos 9 quizzes. Ecrãs novos:
  - menu com perfil
  - Novo jogo, Temas e tamanho do jogo
  - pergunta e resposta com faixa
  - bónus de 1 escolha com prémios multiplicados, e resumo
  - rankings com cartões e lista Top
  - missões que abrem o bónus
  - perfil em páginas, com o tamanho do texto


## Regra
Qualquer alteração a perguntas, imagens ou mapas de uma app tem de ser feita também na enciclopédia dessa app (ex.: no Mundo, `game_d.js`, ramo `nat`, tabela `IMF`). Sempre.

Perguntas novas vão SEMPRE para conjuntos extra no fim do tema: os itens que já existiam ficam na mesma ordem (os conjuntos antigos não mudam) e os novos juntam-se no fim. Em cada tema acrescentado, registar em `NBRK` (`{tema:[n.º de itens antes do lote, …]}`) onde começa cada lote novo — o motor (`core/_tail.js`, `groups`) parte os conjuntos aí.
