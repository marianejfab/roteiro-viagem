# MEU ROTEIRO

**Meu Roteiro** é um site (e app) simples para planejar passeios. Você escolhe as cidades e quantos dias fica em cada uma. O site escolhe os melhores passeios de cada dia, coloca na ordem em que você anda menos e mostra o caminho num mapa colorido.

O site principal é o **`index.html`**. Não precisa instalar nada.

**Site no ar:** https://marianejfab.github.io/roteiro-viagem/

### Instalar como app (PWA)

O site também funciona como **app instalável** (PWA, *Progressive Web App*): ganha ícone próprio e abre em tela cheia, sem a barra do navegador.

- **No computador (Chrome ou Edge):** abra o link e clique no botão branco **Instalar como app**, no topo. Também dá pelo ícone de instalar na barra de endereço.
- **No Android (Chrome):** abra o link, toque no menu ⋮ e depois em **Instalar app** (ou **Adicionar à tela inicial**).
- **No iPhone (Safari):** toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

O app precisa de internet para buscar passeios, mapas e rotas. Sem internet, ele abre e mostra o último roteiro, mas o mapa pode não carregar.

### Arquivos do projeto

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro: a tela, o visual e o funcionamento. |
| `manifest.webmanifest` | A "ficha" do app: nome, cores e ícones. É o que permite instalar. |
| `sw.js` | O *service worker*: um ajudante que guarda a parte fixa do app para abrir rápido. |
| `logo.png` | O logo do app em alta qualidade. |
| `logo.svg` | O desenho original do logo, que pode ser editado. |
| `icons/` | Os ícones do app, em vários tamanhos, feitos a partir do logo. |
| `README.md` | Este guia. |

---

## Parte 1 — Como usar o site

**Rastrear voos:** na aba Rastrear voos dá para colocar vários aeroportos de saída e de chegada (a lista aparece a partir de 2 letras), escolher datas exatas ou **datas flexíveis** (um período para sair e quantos dias quer viajar) e ver o gráfico de preços. Ainda é uma prévia: os preços são de exemplo e o rastreio automático vai funcionar quando o app tiver um servidor.

**Cores claras ou escuras:** no cantinho de cima, à direita, há um botão redondo com uma lua 🌙 (muda para o tema escuro) ou um sol ☀️ (muda para o tema claro). O app lembra a sua escolha. Se você nunca tocar nele, o app segue a cor do seu celular ou computador.

1. Em **Cidade 1**, comece a digitar o nome da cidade. A partir da 2ª letra aparece uma lista com cidade, estado e país: clique na certa (ou use as setas ↑ ↓ e Enter).
2. Use os botões **−** e **+** para escolher quantos dias vai ficar.
3. Se vai a mais de uma cidade, clique em **+ Adicionar cidade**.
4. Se quiser, escolha a data do primeiro dia e a hora em que sai para passear.
5. Escolha:
   - como vai se deslocar: **A pé**, **Metrô** e/ou **De carro**. Pode marcar mais de um. Em cada trecho o app usa o melhor dos marcados: a pé quando é perto (até uns 12 minutos), senão o mais rápido. "Metrô" também usa trem e bonde, se a cidade tiver, com horários reais de um dia útil;
   - o **número de passeios por dia**: Tranquilo (3), Normal (4) ou Intenso (6);
   - o **tipo de passeio**: Gratuitos, Pagos ou Misturados.
6. Clique em **Montar roteiro** e espere de 20 a 40 segundos.

Os dias aparecem em **cartões lado a lado (carrossel)**, um de cada vez. Para passar de um dia para outro, use as setinhas brancas dos lados, os botões **Dia 1, Dia 2…** ou arraste para o lado com o dedo. Cada cartão tem cor própria, mapa, horário de cada parada e tempo de caminhada entre elas. Em cada parada você pode:


| Botão | O que faz |
|---|---|
| ↑ Subir / ↓ Descer | Muda a ordem da parada |
| Trocar | Mostra outros passeios por perto para colocar no lugar |
| Remover | Tira a parada do dia |
| Mover para… | Leva a parada para outro dia |
| + Adicionar parada | Mostra sugestões e deixa buscar pelo nome (ex.: um restaurante famoso) |
| Abrir no Google Maps | Abre o caminho do dia no celular, com navegação |

Entre uma parada e outra aparece como ir: por exemplo, *"de metrô · 25 min · metrô linha Azul até Restauradores"*, com o tempo das outras opções logo abaixo. No mapa, a linha contínua é a pé ou de carro, e a **tracejada** é metrô.

### Colocar um lugar que você quer muito ir

Com o roteiro pronto, use a caixa **"Quer ir a algum lugar que não está no roteiro?"**, que fica logo abaixo dos dias:


1. Escreva o nome do lugar (um restaurante, uma loja, um museu ou um endereço) e clique em **Procurar**.
2. O app mostra o que encontrou e **sugere o melhor dia**: aquele em que o lugar fica mais perto das outras paradas. Se preferir outro dia, é só escolher na lista.
3. Clique em **Colocar no roteiro**. O lugar entra no ponto do caminho que menos desvia, a rota é recalculada e o **mapa é atualizado na hora**.

O roteiro que está na tela fica guardado no navegador. Se fechar e abrir de novo, ele continua lá.

### Salvar roteiros (Meus roteiros)

Você escolhe se quer guardar um roteiro ou não:

1. Com o roteiro pronto, clique no botão verde **Salvar roteiro**.
2. Escreva o nome que quiser, por exemplo *"Férias em Portugal"*, e clique em **Salvar**. Se deixar em branco, o app usa um nome sugerido, como *"Lisboa e Porto · 3 dias"*.
3. Para ver os roteiros guardados, clique em **Meus roteiros**, lá no alto da página. O número laranja mostra quantos estão salvos.
4. Em cada roteiro salvo:
   - **Abrir** mostra o roteiro de novo, com os mapas. Se mudar alguma coisa, clique em **Salvar alterações**.
   - O **lápis ✏️** ao lado do nome deixa trocar o nome do roteiro.
   - **Apagar** tira o roteiro da lista. O app pergunta antes, porque não dá para desfazer.

Montar um roteiro novo não apaga os que estão salvos. Eles ficam guardados **neste aparelho e neste navegador**: o que você salva no computador não aparece no celular.


**Importante:** os preços dos passeios pagos são **estimativas**, em reais, por adulto. Confira preço e horário no site oficial antes de ir.

### Para quem tem curiosidade: de onde vêm os dados

- Os lugares e a fama de cada um vêm da **Wikidata** (o "banco de dados" da Wikipédia). Quanto mais Wikipédias falam de um lugar, mais famoso ele é.
- O mapa vem do **OpenStreetMap**, um mapa-múndi feito por voluntários.
- O caminho e o tempo a pé ou de carro vêm do **OSRM**, que calcula rotas pelas ruas reais.
- O metrô vem do **Transitous**, um serviço gratuito e comunitário com os horários do transporte público de muitas cidades do mundo. Se a cidade não estiver lá, o app avisa: "Sem metrô que ajude neste trecho".
- Tudo isso é gratuito e não precisa de senha nem de "chave".

---

## Parte 2 — Colocar o site no GitHub (passo a passo)

Assim o site ganha um endereço na internet (um link) e você abre com um clique, no computador ou no celular. Não precisa instalar nada: tudo é feito pelo navegador.

### Passo 1: criar a conta

1. Abra **github.com** e clique em **Sign up** ("cadastrar").
2. Escolha um e-mail, uma senha e um **nome de usuário**. Esse nome vai aparecer no link do seu site, então prefira algo curto, por exemplo `mariaviagens`.
3. Confirme o código que chega no seu e-mail.

### Passo 2: criar um repositório

Um **repositório** é uma pasta do seu projeto guardada no GitHub.

1. No canto de cima, à direita, clique no **+** e depois em **New repository**.
2. Em **Repository name**, escreva `roteiro-viagem`.
3. Deixe marcado **Public** (público). O site grátis do GitHub só funciona com repositório público. Ninguém consegue mudar seus arquivos, só ver.
4. Clique em **Create repository**.

### Passo 3: enviar os arquivos

1. Na página do repositório novo, clique no link **uploading an existing file** ("enviar um arquivo que já existe").
2. Arraste para a janela os arquivos **`index.html`** e **`README.md`**. Envie só esses dois.
3. Lá embaixo, em **Commit changes**, escreva uma frase curta, como `Primeira versão do site`.
4. Clique no botão verde **Commit changes**.

### Passo 4: ligar o site (GitHub Pages)

1. No repositório, clique em **Settings** (a engrenagem, no menu de cima).
2. No menu da esquerda, clique em **Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Em **Branch**, escolha **main** e, ao lado, **/ (root)**. Clique em **Save**.
5. Espere 1 ou 2 minutos e recarregue a página. Vai aparecer: *"Your site is live at…"* com o link, parecido com
   `https://SEU-USUARIO.github.io/roteiro-viagem/`
6. Pronto! Guarde esse link nos favoritos ou mande para o celular.

### Passo 5: editar pelo GitHub

1. No repositório, clique no arquivo **`index.html`**.
2. Clique no **lápis** ✏️ (Edit this file), no canto de cima à direita do arquivo.
3. Mude o que quiser. Exemplo fácil: procure o texto `Roteiro de viagem` (aperte **Ctrl+F**) e troque pelo nome que quiser.
4. Clique em **Commit changes…**, escreva o que mudou (ex.: `Troquei o título`) e confirme.
5. Espere cerca de 1 minuto e recarregue o seu site: a mudança aparece.

Se errar alguma coisa, dá para voltar atrás: clique em **History** (o relógio, em cima da lista de arquivos). Ali aparece cada mudança que você salvou, e você pode abrir uma versão antiga e copiar o texto de volta.

**Dica:** para mudanças grandes, peça ajuda ao Claude. Ele altera o `index.html`, e você só precisa enviar o arquivo novo pelo **Add file → Upload files** (o novo substitui o antigo).

---

## Parte 3 — Glossário (os termos que você vai ver)

| Termo | O que quer dizer |
|---|---|
| **GitHub** | Site que guarda projetos e o histórico de todas as mudanças. Também pode publicar sites de graça. |
| **Git** | O "motor" por trás do GitHub, que registra versões. Pelo site você usa sem instalar nada. |
| **Repositório (repo)** | A pasta do projeto no GitHub, com os arquivos e o histórico. |
| **Commit** | "Salvar com anotação": cada vez que você salva uma mudança, escreve uma frase dizendo o que mudou. Vira um ponto no histórico. |
| **Commit message** | A frase que descreve o commit (ex.: `Troquei o título`). |
| **Branch (ramo)** | Uma linha de versões do projeto. A principal se chama **main**. Para começar, você só usa ela. |
| **Upload** | Enviar arquivos do seu computador para o GitHub. |
| **Push / Pull** | Enviar (push) ou buscar (pull) mudanças entre o computador e o GitHub, quando se usa o programa Git. Pelo site você não precisa disso. |
| **Clone** | Baixar uma cópia completa do repositório para o computador. |
| **Fork** | Copiar o repositório de outra pessoa para a sua conta, para mexer à vontade. |
| **Pull request (PR)** | Um pedido para juntar mudanças no projeto, para alguém revisar antes. Útil quando mais de uma pessoa mexe. |
| **Issue** | Um "chamado" ou anotação de problema ou ideia dentro do repositório. |
| **GitHub Pages** | O serviço grátis do GitHub que transforma o repositório num site com link. |
| **Deploy** | Publicar: colocar a versão nova no ar. |
| **README.md** | O arquivo de "leia-me" que aparece na página inicial do repositório (é este aqui). O `.md` quer dizer *Markdown*, um jeito simples de escrever texto com títulos e listas. |
| **index.html** | A página principal de um site. **HTML** é a estrutura da página, **CSS** é o visual (cores, tamanhos) e **JavaScript** é o comportamento (botões, cálculos). Os três estão dentro desse arquivo. |
| **Público / Privado** | Público: qualquer um vê, mas só você altera. Privado: só você (e quem você convidar) vê. |
| **API** | Um "balcão de atendimento" de outro serviço, onde o site pede dados (ex.: o mapa ou a rota). |

---

## Abrir sem internet do GitHub (alternativa)

Também dá para abrir dando **dois cliques** no `index.html` no seu computador. Funciona na maioria das vezes. Se o mapa ou a busca falharem desse jeito, use o link do GitHub Pages (Parte 2), que é o jeito mais garantido.
