# Komma — site público e instalável

**Komma** é um afinador cromático para violino e violão: detecta a nota pelo microfone, mostra o desvio em cents e toca tons de referência. Calibração do Lá de **392 a 466 Hz** (inclui 415 e 430, da música antiga), detecção pelo algoritmo YIN, preferências salvas no aparelho. **Feedback tátil:** pulso curto ao entrar na zona de afinado e pulso duplo ao cravar no centro — funciona no Android; no iPhone a Apple não libera vibração para páginas web, então lá ele fica em silêncio, sem erro. O nome vem da **coma**, a diferença mínima entre intervalos nos temperamentos históricos.

**Endereço do site, depois de publicar:** https://desejonas.github.io/komma/

O endereço é todo em minúsculas porque ele herda o nome do repositório (`komma`). O nome de exibição do app continua **Komma**, com K maiúsculo — no título da página e no nome ao instalar. Só o endereço é minúsculo.

Este pacote é um **site estático**: todo o trabalho acontece no aparelho de quem visita. Não há servidor, conta nem custo — a hospedagem é o **GitHub Pages**, gratuito.

**Design (v35):** visual chapado sobre preto puro — cartões e painéis em cinza neutro sólido **#181818**, sem bordas, sem vidro e sem brilho; a separação entre cartão e fundo é só o preenchimento. O tema é **automático pelo aparelho**: quem está no modo claro do sistema vê a paleta clara correspondente (fundo off-white, cartões brancos, texto escuro), sem interruptor no app. Com o microfone desligado, o visor mostra a frase **TOQUE PARA AFINAR** em Bricolage Grotesque, num cartão de tamanho fixo — o mesmo tamanho do afinador ativo. Não há mais o cartão de Frequência livre: fica só o cartão do **Lá de referência**. Os cartões de nota são totalmente estáticos (nada de animações ou escalas que desloquem o layout; só a cor muda). As cores aparecem só nos estados de uso: verde quando a corda está afinada, âmbar quando está perto, vermelho quando está longe e azul enquanto um tom de referência toca. O ícone oficial segue o estilo do ícone atual do Facebook, trocando a letra: um **k minúsculo** chapado no azul do Facebook (**#1877F2**) sobre um quadrado preto de cantos arredondados. É esse mesmo k minúsculo que aparece na aba e na barra de endereços do navegador (o **favicon**): são arquivos pequenos feitos da mesma arte, com a letra bem grande para continuar legível em tamanho miniatura. Na **v26**, o **slider** do Lá ganhou **travas magnéticas**: ao arrastar, o valor segura de leve nas frequências de referência mais usadas — **415 Hz** (barroco), **430 Hz** (clássico), **440 Hz** (padrão) e **442 Hz** (orquestras atuais) — com captura a ±1,5 Hz e soltura a ±2,2 Hz (a folga entre capturar e soltar é a **histerese**, que impede o valor de tremer na borda), mais um pulso tátil curtíssimo ao travar, onde a plataforma oferece vibração; teclado e botões +/−/padrão passam livremente, sem grudar. A composição da tela também foi corrigida: no celular o app ocupa a altura inteira (**100dvh**), com a sobra repartida entre o visor e a área das cordas — que cresce da base de 208 px até o teto de 340 px —, sem vazio grande em cima nem embaixo; no desktop, o visor ficou maior e mais quadrado, preenchendo a coluna esquerda inteira, e as duas colunas começam e terminam nas mesmas linhas, sem vãos entre os cartões. Na **v27**, o respiro superior passou a respeitar de verdade a **área segura**: o padding-top é o maior entre o respiro anterior e `env(safe-area-inset-top) + 24px` (com `viewport-fit=cover` na meta viewport), então o primeiro cartão começa sempre abaixo da Dynamic Island e do notch, sem encostar neles — no celular e no desktop. E o app ficou **estático, sem rolagem**: altura exata de **100dvh**, overflow escondido e nenhuma barra de rolagem em nenhum tamanho de tela, aproveitando o máximo dela e respeitando as margens; em telas baixas o visor e a área das cordas encolhem dentro dos seus limites, e em telas altas eles absorvem a sobra. Na **v28**, o fluxo do microfone foi corrigido: a faixa **“Microfone bloqueado”** agora só aparece depois que uma tentativa real de `getUserMedia`, feita naquela sessão, volta negada por permissão (`NotAllowedError`/`SecurityError`) — é a única via que mostra esse estado. Qualquer outra falha (navegador sem a API, pedido sem resposta, escuta interrompida, aparelho ocupado) mostra a mesma faixa em versão **neutra**, de “toque para tentar de novo”, sem afirmar bloqueio. A leitura de permissão (`permissions.query`) saiu do caminho — no Safari ela divergia do comportamento real do `getUserMedia` e marcava “bloqueado” um microfone já liberado nas configurações — e respostas tardias de tentativas antigas de ligar o microfone não mudam mais o estado da escuta. Na **v29**, a tela passou a ser **preenchida por completo**: laterais e parte inferior usam a **mesma margem** — **14 px** no celular e **28 px** no desktop —, com a margem inferior medida a partir da **área segura**, e as regiões flexíveis (visor e área das cordas) consomem **toda a altura restante**, sem vão sob o último cartão; o topo é a única exceção e mantém o respiro maior da área segura. No navegador, a altura de **100dvh** já é a área visível **acima do Dock** do Safari, então o preenchimento termina acima dele, com a margem medida sobre essa área visível. E o microfone ganhou um conserto de espera: uma tentativa de `getUserMedia` **pendente nunca é invalidada pelo tempo** — o vigia de 4 segundos agora só troca o texto do aviso para um de **espera** (“está demorando para responder”), sem tocar no estado da tentativa; se a resposta chegar depois, a escuta arma normalmente, e só um **novo toque** do usuário substitui a tentativa anterior. Na **v30**, o desktop perdeu o **teto de largura**: as colunas agora **preenchem toda a janela**, sem o limite anterior de 1320 px, mantendo a **margem uniforme de 28 px** em volta — laterais iguais às de cima e de baixo, com o layout se adaptando responsivamente a qualquer largura de janela. E o pedido do microfone mudou de ordem: o `getUserMedia` passou a ser a **primeira operação do toque**, chamado de forma **síncrona**, ainda dentro do gesto do usuário, **antes** de qualquer criação ou retomada do `AudioContext` — o contexto, o grafo e a análise só nascem **depois** que o stream chega, dentro do `.then` do pedido. O handler que arma a escuta roda na **fase de captura**, antes do `unlockAudio`, e o clique na faixa de aviso também pede o microfone **antes** do pizzicato. Até a v29, o caminho do toque criava/retomava o contexto e tocava um buffer silencioso antes de pedir o microfone, e o WebKit perdia a janela de autorização do gesto, recusando o pedido em silêncio, sem mostrar aviso nenhum — a mesma recusa no Safari do iPhone, no Safari do Mac e nas webviews do Muse, mesmo com a permissão liberada nos aparelhos. Na **v31**, entrou o **experimento do microfone**, da hipótese do Jonas de que a **tela de escolha** pode ter quebrado o caminho do pedido: o toque no **diapasão** foi reduzido ao **caminho mais primitivo possível** — o mesmo de um afinador simples que funciona no mesmo Safari. Um **handler de clique direto** no próprio botão, cuja **primeira operação** é `navigator.mediaDevices.getUserMedia({ audio: true })`, sem nenhuma camada intermediária: sem `startListening`, sem `unlockAudio` antes e sem handler global de `pointerdown` envolvido — os três handlers globais (o que arma a escuta, o `unlockAudio` e o pulso tátil) **poupam esse botão** pelo alvo do toque. E **nenhuma chamada** de microfone do app leva mais **constraint de processamento**: todas pedem só `{ audio: true }`, sem `echoCancellation`, `noiseSuppression` ou `autoGainControl` — o stream vem com o processamento padrão do navegador e a análise o usa como vier. Só com o stream em mãos é que o resto segue como sempre: o `AudioContext` nasce, o grafo de análise é montado sobre o stream e o loop de detecção começa. Até a v30, o clique no diapasão passava pelo `startListening` e as chamadas pediam o stream com o processamento do navegador desligado. Na **v32**, a **captação crua** foi **restaurada** sobre o caminho primitivo da v31, que permanece **intacto**: as chamadas de `getUserMedia` voltam a pedir `{ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }` — sem cancelamento de eco, sem supressão de ruído e sem ganho automático do navegador —, para a análise receber o sinal do microfone como ele é, como era até a v30. O que a v31 provou fica como está: o **handler de clique direto** no diapasão, com o pedido como **primeira operação** do toque, e os handlers globais **poupando esse botão**. Na v31, para isolar a causa do bloqueio, todas as chamadas pediam só `{ audio: true }`, com o processamento padrão do navegador; com a causa encontrada — era o estado guardado do endereço no Safari, não o código —, a captação crua volta sem mexer no caminho do pedido. Na **v33**, o app **não muda** — muda só a **estratégia de atualização do service worker**. O sintoma, relatado pelo Jonas: fechar a aba e abrir de novo carregava a versão nova, com o microfone funcionando; mas **atualizar a página sem fechar a aba** trazia o comportamento antigo, porque a aba aberta ficava presa ao **service worker velho**, que servia o `index.html` do cache da versão dele. A correção tem quatro partes: **(1)** na instalação, o service worker novo chama `skipWaiting()` e **ativa de imediato**, sem esperar as abas antigas fecharem; **(2)** na ativação, ele chama `clients.claim()`, assume as abas abertas e **apaga todos os caches de versões anteriores**, mantendo só o cache da versão atual (`komma-v33`); **(3)** os pedidos de **navegação** (a página HTML) passam a ser **network-first**: buscam a versão mais nova na rede e só usam o cache se a rede falhar (offline) — assim, um simples atualizar já traz a versão corrente; os demais arquivos seguem **cache-first**; **(4)** no trecho de registro dentro do `index.html`, ao detectar que um service worker novo assumiu o controle (`controllerchange`), a página **recarrega uma única vez** — com trava contra loop e sem recarregar na primeira instalação —, para a aba aberta passar a rodar a versão nova **sem precisar fechar**. O código do afinador permanece byte a byte o mesmo da v32, fora esse trecho de registro. Na **v34**, entra o **puxar para atualizar invisível** (**pull-to-refresh**): arrastar **predominantemente para baixo**, a partir de qualquer ponto da página, e **soltar além de ~72 px** **recarrega a página** — e, durante o gesto, **nada se mexe**: nenhum elemento é transladado, nenhum indicador aparece, o layout não desloca um pixel; o `location.reload()` ao soltar é o **único retorno**. O gesto é medido com **Pointer Events**, valendo para **toque e mouse**; no braço de toque, assim que o arrasto é classificado como pull (vertical dominante para baixo), o `preventDefault` com `passive: false` mata qualquer rolagem, elástico/**rubber-band** ou pull nativo do navegador — somado ao `overscroll-behavior: none` que `html`/`body` já têm. Um arrasto **predominantemente horizontal ou para cima nunca** é classificado como pull: o **slider do Lá** e a troca de oitava nas cordas, ambos horizontais, seguem donos dos seus gestos, e toques simples em cartões e botões não têm arrasto, então nada muda para eles. Todo o resto — layout, sons, microfone e a estratégia de atualização do service worker da v33 — permanece igual. Na **v35**, a **piscada ao atualizar** foi **eliminada**: ao recarregar, por um instante apareciam as **camadas de baixo dos cartões** — a tela que deveria estar escondida vazava por baixo antes de o app terminar de montar. A correção tem três partes: **(1)** um **script mínimo e bloqueante no head** aplica o **tema antes de qualquer pintura**, fixando no `<html>` a cor de fundo vigente (claro `#d8d8db` ou escuro `#000`, os mesmos valores de `--bg` no CSS, conforme a preferência do sistema) — o **primeiro quadro já nasce na cor certa**, sem fundo branco ou errado piscando; **(2)** a **camada inativa** (tela de escolha × afinador) já nasce **escondida por CSS desde o primeiro quadro** — o visor nasce com a classe `is-waiting` no próprio HTML —, sem depender de JavaScript rodar depois para escondê-la; **(3)** o **contêiner do app** começa **invisível sob um véu da mesma cor do fundo** (a classe `booting` no `<html>`, com `visibility: hidden` no contêiner — o layout já ocupa o lugar definitivo, nada se move ao revelar) e só é **revelado no fim da montagem**, no mesmo quadro em que layout e estado já estão prontos, com uma rede de segurança que tira o véu em 2,5 s se o script principal não rodar por qualquer motivo. Antes, durante e depois da atualização, o olho vê só a **página estática na cor certa**: nada pisca, nenhuma camada vaza, nada muda. Todo o resto — layout, sons, microfone, o puxar para atualizar da v34 e a estratégia de atualização do service worker da v33 — permanece igual.

## O que tem neste pacote

| Arquivo | Para quê |
|---|---|
| `index.html` | O Komma inteiro (página, estilo e código num arquivo só) |
| `manifest.webmanifest` | O **manifesto**: nome, ícone e modo de abertura do app instalado |
| `sw.js` | O **service worker**: guarda o app no aparelho para abrir offline |
| `icons/` | Ícones de instalação (192, 512, versão adaptável e o da tela de início do iPhone) e os favicons pequenos (16, 32 e 48) |
| `favicon.ico` | O ícone da aba do navegador (o k minúsculo), em vários tamanhos num arquivo só |
| `.nojekyll` | Arquivo vazio que impede o GitHub de processar o site com Jekyll |
| `README.md` | Este passo a passo (no repositório, ele aparece como a página de apresentação) |

## Como publicar (só da primeira vez)

Você já tem a conta **desejonas** no GitHub. Daqui em diante são só cliques no site do GitHub — nenhum programa novo, nenhum comando.

### 1. Criar o repositório

1. Entre em https://github.com já logado como **desejonas**.
2. No canto superior direito, clique no **+** e depois em **New repository**.
3. Em **Repository name**, escreva exatamente: `komma` (tudo em minúsculas, com o k minúsculo — o endereço do site herda esse nome, assim: `desejonas.github.io/komma`). Não se preocupe: o nome de exibição do app continua **Komma** com maiúscula; só o endereço fica minúsculo.
4. Deixe marcado **Public** — é o que permite o site gratuito e aberto a quem tiver o link.
5. Não marque nenhuma das caixas abaixo (README, .gitignore, license). O repositório nasce vazio, de propósito.
6. Clique em **Create repository**.

### 2. Subir os arquivos

1. Extraia (descompacte) o arquivo `afinador-github-pages.zip` no seu computador. Dentro dele estão os arquivos da tabela acima.
2. Na página do repositório recém-criado, clique no link **uploading an existing file**.
3. Arraste **tudo** o que estava dentro do zip para a área de upload — incluindo a pasta `icons` inteira, não só os arquivos soltos. (Também funciona clicar em **choose your files** e selecionar tudo.)
4. Confira se a lista mostra `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `README.md`, `favicon.ico` e a pasta `icons` com 7 imagens dentro.
5. No fim da página, clique no botão verde **Commit changes**.

### 3. Ligar o GitHub Pages

1. No repositório, clique na aba **Settings** (engrenagem, no topo).
2. No menu lateral esquerdo, clique em **Pages**.
3. Em **Build and deployment → Source**, deixe **Deploy from a branch**.
4. Logo abaixo, em **Branch**, escolha **main** e a pasta **/ (root)** e clique em **Save**.
5. Aguarde de 1 a 3 minutos e atualize a página: aparece no topo o aviso de que o site está no ar, com o endereço.

### 4. Abrir e testar

Abra https://desejonas.github.io/komma/ no celular. Toque uma corda: o Komma deve escutar e mostrar a nota. Se o microfone não for pedido na primeira abertura, toque uma vez em qualquer ponto da tela.

## Como instalar como aplicativo

Instalado, o Komma ganha ícone próprio, abre em tela cheia e funciona sem internet (depois da primeira visita). Não passa por nenhuma loja.

- **iPhone (Safari):** abra o site → botão **Compartilhar** → **Adicionar à Tela de Início** → **Adicionar**.
- **Android (Chrome):** abra o site → menu **⋮** → **Instalar app** (ou **Adicionar à tela inicial**).
- **Computador (Chrome ou Edge):** abra o site → ícone de instalação na barra de endereços → **Instalar**.

Quem recebe o seu link faz exatamente o mesmo — é assim que outras pessoas "baixam" o seu app, de graça.

## Para o microfone não pedir permissão toda vez (iPhone)

A permissão é do iOS, não do site. No **Safari**, ela pode ser fixada:

1. Abra o site no Safari.
2. Toque em **aA** (à esquerda do endereço) → **Ajustes do Site**.
3. Em **Microfone**, marque **Permitir**.

No app instalado pela tela de início, a permissão é separada da do Safari: se na primeira abertura ele não escutar, toque uma vez na tela para o pedido aparecer e aceite.

## Como atualizar o site depois

1. No repositório, clique em **Add file → Upload files**.
2. Arraste os arquivos novos por cima (normalmente só o `index.html`) e clique em **Commit changes**.
3. Em 1 a 3 minutos a versão nova está no ar, no mesmo endereço.

Detalhe do app instalado: ele guarda uma cópia para funcionar offline. Se uma atualização demorar a aparecer num aparelho, feche o app e abra de novo. Nas atualizações preparadas pela Muse, o número de versão do `sw.js` já vem trocado, o que força a troca da cópia guardada.

## Problemas comuns

- **Abriu e não emite som nos tons de referência:** confira se o celular não está no silencioso e toque uma vez na tela antes (o navegador só libera o som depois de um toque).
- **Microfone não funciona:** o site precisa estar no endereço `https://` do GitHub Pages — é o caso. Abrir o arquivo solto no computador, fora do site, não libera o microfone.
- **Página em branco ou versão antiga:** limpe a aba e abra o endereço de novo; confira em **Settings → Pages** se o aviso de publicação está verde.

## Custo

Zero, e sem prazo: conta gratuita do GitHub + GitHub Pages. Endereço próprio (domínio) é opcional e é a única peça paga desse caminho — não é necessário para publicar nem para instalar.
