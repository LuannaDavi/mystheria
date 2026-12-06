# 🐉 Mysthéria

Um modpack de Minecraft focado em **fantasia, aventura e tecnologia**, com cerca de 300 mods de conteúdo (mais de 350 arquivos, contando as bibliotecas) que cobrem civilização, magia, exploração, combate, culinária e construção, tudo amarrado por uma progressão própria de missões.

![Minecraft](https://img.shields.io/badge/Minecraft-1.20.1-62B47A?style=flat-square)
![Forge](https://img.shields.io/badge/Forge-47.4.20-3C5A99?style=flat-square)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=flat-square)

## 📑 Índice

1. [Requisitos](#-requisitos)
2. [Instalação (comece pelo Git LFS)](#-instalação)
3. [Estrutura do repositório](#-estrutura-do-repositório)
4. [Dicas úteis](#-dicas-úteis)
5. [Problemas conhecidos](#-problemas-conhecidos)
6. [Missões (FTB Quests)](#-missões-ftb-quests)
7. [O que tem pra fazer no pack](#-o-que-tem-pra-fazer-no-pack)
8. [Avisos e créditos](#-avisos-e-créditos)

---

## 📋 Requisitos

| | |
|---|---|
| **Versão do Minecraft** | 1.20.1 |
| **Forge** | 47.4.20 |
| **Java** | 21 ou superior (o Minecraft 1.20.1 roda em 17, mas pelo menos um mod do pack, o Spawn Animations, foi compilado para Java 21) |
| **Git + Git LFS** | Obrigatório para baixar os mods (veja o passo 1 da instalação) |
| **RAM recomendada** | 8-10 GB alocados no mínimo (pack pesado, com muitos mods de worldgen e efeitos visuais) |
| **Espaço em disco** | ~5 GB (mods + resourcepacks + saves) |
| **Download** | ~1,9 GB só de mods, baixados pelo Git LFS |

---

## 🚀 Instalação

> ⚠️ **Passo principal: os `.jar` deste repositório são arquivos do Git LFS.** Se você baixar o repositório do jeito comum (botão *Download ZIP*, ou `git clone` sem o Git LFS instalado), cada `.jar` vem como um **ponteiro de texto de ~130 bytes** e não como o mod de verdade. O jogo não abre, ou acusa "mod inválido". Faça o passo 1 antes de qualquer outra coisa.

### 1. Baixar o pack com Git LFS (obrigatório)

1. Instale o **Git**: [git-scm.com](https://git-scm.com). No Windows o instalador já inclui o **Git LFS**. No Linux/Mac instale também o `git-lfs` (por exemplo `sudo apt install git-lfs` ou `brew install git-lfs`).
2. Abra um terminal e rode, **uma vez só**, `git lfs install`.
3. Clone o repositório. O Git LFS baixa os jars de verdade durante o clone (~1,9 GB, pode demorar):

   ```bash
   git clone https://github.com/LuannaDavi/Projeto-Mine-2.git
   ```

4. **Conferência:** abra `.minecraft/mods` e olhe o tamanho dos arquivos. Os jars de verdade têm vários MB (o `L_Enders_Cataclysm-3.16.jar`, por exemplo, tem uns 128 MB). Se algum tiver ~130 bytes, é um ponteiro: entre na pasta do repositório e rode `git lfs pull`.

> 📌 O botão *Download ZIP* do GitHub não serve: por padrão ele só leva os ponteiros, não os jars (a menos que o dono do repositório ligue a opção *Include Git LFS objects in archives*).
>
> 📌 **Se o download dos jars falhar:** o GitHub limita a banda do Git LFS (10 GiB por mês na conta gratuita), e esse limite é do repositório, somado entre todo mundo que baixa. Como o pack tem ~1,9 GB, ele estoura com poucos downloads completos. Quando estoura, o LFS fica desligado até o mês seguinte e os jars continuam como ponteiros. Se acontecer, tente de novo depois ou avise quem mantém o pack.
>
> 📌 Já clonou sem o LFS? Instale o Git LFS, rode `git lfs install` e depois `git lfs pull` dentro da pasta do repositório. Não precisa clonar de novo.

### 2. Instalar o Forge

Instale o Forge **1.20.1 (47.4.20)** com o Java da tabela de requisitos e crie uma instalação nova no seu launcher.

### 3. Copiar as pastas para o jogo

Copie para a pasta `.minecraft` do jogo (ou a pasta da instalação do seu launcher), **a partir de `.minecraft` do repositório**:

| Pasta / arquivo | Para quê |
|---|---|
| `mods/` | Todos os mods (só funciona se o passo 1 deu certo) |
| `config/` | Configurações dos mods e as **missões** (`config/ftbquests/quests/`). Substitui as configs que você já tem |
| `defaultconfigs/` | Padrões que o Forge aplica a **mundos e configs novos** (por exemplo Recruits e Guard Villagers) |
| `configureddefaults/` | Configurações iniciais copiadas só se ainda não existirem (inclui o `options.txt` com as teclas) |
| `kubejs/` | A pasta **inteira**: `server_scripts`, `client_scripts`, `data`, `assets` e `config`, não só uma parte |
| `resourcepacks/` | Resource packs (opcionais) |
| `patchouli_books/` | Livros-guia do pack |
| `spawnbiomes.txt`, `biggerstacks-rules.xml`, `log4j2.xml` | Ajustes soltos |

> 🛠️ O repositório espelha a estrutura de uma pasta `.minecraft`, então cada caminho existe aqui com o mesmo nome. Não copie a pasta `.git`.

### 4. Primeira abertura

Abra o jogo. É esperado que a primeira abertura possa dar erro: se der, feche e abra de novo. Nessa abertura o Configured Defaults copia o `options.txt` (teclas e opções) **só se você ainda não tiver um**; para reaplicar, apague ou renomeie o seu `options.txt` antes.

> 🌍 As configurações de `defaultconfigs/` valem só para **mundos criados depois** da instalação. Mundos antigos guardam a própria cópia em `saves/<mundo>/serverconfig/`, então edite o arquivo de lá se quiser a mudança neles.

### 5. (Recomendado) Memória do launcher

Ajuste a memória do launcher com os argumentos de `config_launcher.txt`, escolhendo a versão certa para os GB de RAM do seu PC.

### ✅ Missões do FTB Quests não aparecem?

As missões são lidas de `config/ftbquests/quests/` dentro da pasta do jogo (o FTB Quests procura exatamente esse caminho). Confira:

1. Essa pasta existe e tem `data.snbt`, `chapter_groups.snbt` e a subpasta `chapters` com os capítulos.
2. Você copiou a pasta `config` do repositório (passo 3).
3. Se mesmo assim nada aparecer, o jeito antigo: abra o jogo, crie um mundo, ative o **modo de edição** do FTB Quests, crie uma missão qualquer só para a pasta ser gerada e **saia do modo de edição**. Depois copie os arquivos de `.minecraft/config/ftbquests/quests/` do repositório para essa pasta, garantindo que os capítulos fiquem em `chapters`.

---

## 🗂️ Estrutura do repositório

| Caminho | O que tem |
|---|---|
| `.minecraft/mods/` | Todos os jars do modpack, numa pasta só. **São arquivos do Git LFS**: precisam ser baixados com o Git LFS (veja a instalação) |
| `.minecraft/config/` | Configurações de mods (Distant Horizons, Ice and Fire, Lucky Block, etc.) e as missões em `ftbquests/quests/` |
| `.minecraft/defaultconfigs/` | Padrões do Forge para mundos e configs novos (Recruits, Guard Villagers e outros) |
| `.minecraft/configureddefaults/` | Configurações iniciais copiadas só se ainda não existirem (inclui `options.txt` com as teclas) |
| `.minecraft/kubejs/` | Scripts, datapacks e ajustes de loot, mobs e estruturas |
| `.minecraft/resourcepacks/` | Resource packs opcionais |
| `.minecraft/patchouli_books/` | Livros-guia do pack (Manual de Sobrevivência) |
| `jars corrigidos/` | Cópias de jars ajustados à mão (também são do Git LFS). **Não precisa copiar para o jogo**, existe só por organização |
| `config_launcher.txt` | Argumentos de memória/GC para o launcher (versões de 8 GB e 16 GB) |
| `lista-de-mods.txt` | Lista simples dos jars do pack |
| `LISTA-DE-MODS-POR-CATEGORIA.pdf` | Todos os mods organizados por categoria, com o jar de cada um |

### O que os scripts do KubeJS fazem

- **Início de jogo:** limpam o inventário inicial e entregam o *Manual de Sobrevivência* (o livro-guia do pack).
- **Loot:** reforçam o loot de vilas, masmorras e estruturas e dos baús de dragão.
- **Mobs:** reduzem a frequência de spawn natural de monstros (cortando ainda mais os do **Lycanites Mobs**, para o mundo não ficar saturado de hostilidade) e equipam mobs e guardas.
- **Infectious:** desligam a infecção e os efeitos de radiação do mod, e cortam uma entidade auxiliar que causava lag.
- **Aether:** uma rede de segurança contra queda no vazio.

### Defesa das vilas

O **Guard Villagers** está configurado (em `config/guardvillagers-common.toml`) para gerar guardas também nas vilas do CTOV, Repurposed Structures e Oh The Biomes We've Gone, e o **Recruits** não substitui mais os Iron Golens por recrutas (`OverrideIronGolemSpawn = false`). Isso vale só para vilas e mundos gerados depois da configuração.

---

## 💡 Dicas úteis

- **Mochilas:** o pack tem três mods de mochila diferentes, e elas **não se sobrepõem**:
  - *Camping* → equipa no Curios
  - *Traveler's Backpack* → equipa com botão direito
  - *Sophisticated Backpacks* → não precisa estar equipada, basta estar no inventário
- **Teclas e opções:** o `options.txt` de `configureddefaults` só é copiado se você **ainda não tiver** um `options.txt`. Para reaplicar o do pack, apague ou renomeie o seu. A versão para **Mac ainda não foi feita**: usuários de Mac precisam configurar as teclas manualmente.
- **Resource packs:** são totalmente opcionais.
- **Distant Horizons:** vem com boa parte dos recursos reduzidos por padrão. Isso é proposital, para reduzir lag em sessões longas. Aumentar os ajustes gráficos dele pode causar quedas de performance perceptíveis.
- **Versões de mods:** por mais que existam versões mais novas de alguns mods, o pack mantém certas versões mais antigas por compatibilidade e estabilidade.

---

## ⚠️ Problemas conhecidos

| Problema | Status |
|---|---|
| Usar qualquer armadura do **Brazilian Delight** junto com armas do **Epic Fight Resurrection** pode causar crash, por conflito na biblioteca de dependências | Sem solução encontrada |
| Atacar com armas do **Weapons of Miracles (WOM)** enquanto no ar, em modo criativo, pode causar crash | Sem solução encontrada |
| As missões ainda têm pequenos bugs | Corrigidos aos poucos |

---

## 🗺️ Missões (FTB Quests)

O pack tem uma progressão própria, organizada em **8 grupos, 28 capítulos e 853 missões**, cobrindo praticamente todo o conteúdo relevante. Não é só "mate X, colete Y": cada capítulo tem sua própria introdução e tom, e as recompensas misturam itens de mods diferentes.

**Como a progressão funciona**
- Os capítulos (exceto o tutorial e o final) começam trancados atrás de uma missão-porta ("Abrir Capitulo"): você entrega um item simples e o capítulo abre.
- Dentro do capítulo, as missões formam uma árvore: aparecem aos poucos conforme você cumpre as anteriores, e há ramos paralelos, então nunca existe uma rota única obrigatória.
- Missões de easter egg (Lucky Block, mysti e afins) nunca são requisito para avançar.
- Cada missão avisa na descrição o que realmente é verificado; o resto é desafio sugerido.
- O capítulo final só abre depois de todos os outros.

### 🌱 Fundamentos
- **Primeiros Passos** - o tutorial do pack: mochilas, sono e acampamento, cozinha, estações do ano, combate, encantamento e os primeiros feitiços.

### ⚙️ Tecnologia
- **Engenharia Mecânica** (Create) - engrenagens, esteiras e contraptions que fazem o trabalho pesado por você.
- **Leis da Física Quântica** (Mekanism) - reatores, tubos de energia e máquinas que dobram as leis da física a seu favor.
- **A Colheita Impossível** (Outros Sistemas) - agricultura mágica, do plantio de essência ao Supremium.

### 🔮 Magia
- **Fundamentos da Magia Arcana** (Ars Nouveau) - grimórios, glifos e feitiços moldáveis à sua escolha.
- **Magia de Batalha** - livros de feitiço, colônias sob ataque, batalhas que pedem mais que espada.
- **Tintas e Tempestades** - runas, afinidades e escolas de magia, do primeiro grimório de cobre ao Necronomicon.

### 🧭 Exploração
- **O Mundo e seus Biomas** - estruturas escondidas, pesca lendária, ruínas de todo tipo de bioma.
- **Civilizações** - aldeias, comércio, exércitos de recrutas e a fundação da sua colônia.
- **Estruturas do Mundo** - ruínas, vilarejos reconstruídos, naufrágios.

### ⚔️ Combate
- **Criaturas e Bosses** - chefes, feras raras e caçadas de ponta.
- **Arsenal e Equipamento** - armaduras, escudos e armas para sobreviver ao resto da jornada.
- **Bestiário Selvagem** - espécies estranhas espalhadas por todo canto do mapa.
- **Horrores e Golens** - golens de todo tipo e horrores que preferiam continuar escondidos.
- **Ferreiro Modular** - ferramentas modulares, cabo/cabeça/extra, do bronze ao Manyullyn.
- **Arsenal Avançado** - arcos, armas de fogo e artilharia pesada.
- **Gelo e Fogo** - dragões, mitologia grega, trolls e fadas. Comece pesquisando cobre e prata.
- **Dragões de Berk** - domar, treinar e criar vínculo com dragões do Book of Dragons: ninhos, ovos, rede e lançador, e até um albino que só aparece na lua cheia.

### 🌌 Dimensões
- **O Nether e Suas Profundezas** - o Nether reinventado, com cantos e perigos inéditos.
- **Floresta Crepuscular** (Twilight) - uma floresta com luz própria e uma sequência obrigatória de guardiões.
- **O Fim e Além** - o que sobra do Fim quando fauna e flora tomam conta.
- **O Paraíso Celestial** (Aether) - ilhas flutuantes, um paraíso acima das nuvens, agora com Redux e Delight.
- **Além das Nuvens** (Blue Skies) - um mundo doce e lunar que desafia toda lógica de bioma.
- **Fronteira Estelar** - cinco mundos além da atmosfera. Comece juntando ferro, muito ferro.

### 🏡 Vida e Lazer
- **Extras** - mecânicas por puro prazer, sem pressa nem progressão.
- **Culinária do Mundo** - pratos do mundo inteiro, porque sobreviver bem também é comer bem.
- **Construção e Decoração** - blocos decorativos, móveis, tudo que transforma abrigo em casa.

### 🏆 Desafios
- **O Caminho do Lendário** - o topo da progressão: exige domínio real de todos os sistemas do pack, sem atalho e sem sorte.

---

## 🎒 O que tem pra fazer no pack

Um raio-x dos mods que mais moldam a experiência: os que trazem mundos, criaturas, itens e sistemas novos de verdade. Bibliotecas, compats e mods só de script ficaram de fora desta lista. A lista completa, por categoria, está em [`LISTA-DE-MODS-POR-CATEGORIA.pdf`](LISTA-DE-MODS-POR-CATEGORIA.pdf).

### 🌍 Mundos e exploração

- **Ad Astra** (+ Extra Additions, More Structures, Tools) - bota um foguete de pé, sai do planeta e visita a Lua, Marte e além. Tem oxigênio para gerenciar, então não esquece o capacete.
- **Aether** (+ Redux, Delight, Explore Ruins) - o contraponto celestial do Nether: ilhas flutuantes, moas para montar, e um paraíso que também quer te matar, só que educadamente.
- **Blue Skies** - duas dimensões novas inteiras (Everbright e Everdawn), cada uma com bioma, mobs e árvores gigantes próprios.
- **Twilight Forest** - floresta amaldiçoada clássica, com labirintos, castelos e chefes que só abrem caminho se você provar que merece.
- **The Outer End** - expande o fim do mundo com muito mais conteúdo.
- **Incendium** - estruturas, biomas e mobs novos para o Nether.
- **Repurposed Structures** - reconstrói estruturas vanilla para combinar com todos os biomas novos dos outros mods.
- **Dungeons Arise** (+ Seven Seas) - masmorras e fortalezas espalhadas pelo mapa, incluindo variantes marítimas.
- **Luki's Grand Capitals** - vilas e estruturas de pillagers vanilla reconstruídas.
- **Starlit** e **Billow** - um céu vivo (estrelas, Via Láctea, auroras, cometas) e nuvens com estilos diferentes.

### 🐉 Criaturas e monstros

- **Ice and Fire** - dragões que voam, cospem elemento e guardam covil cheio de tesouro. Traz também ciclopes, górgonas, hidras e um bestiário digno de mitologia.
- **Book of Dragons** (+ Draggletail Utils, Dragon Bond, Beyond the Bond, More Albinos, Roost Respawn, Dragon Colonies, BerkBrain) - dragões do universo de *Como Treinar o Seu Dragão*: dá para domar, treinar, criar vínculo e, com o Dragon Colonies, guardas do MineColonies podem cavalgar e coordenar dragões.
- **Alex's Mobs** - dezenas de criaturas, das realistas às bem estranhas.
- **Alex's Caves** - cavernas profundas com bioma e monstros próprios.
- **Mowzie's Mobs** - poucos mobs, mas cada um é praticamente um mini-chefe com padrão de ataque único.
- **L_Ender's Cataclysm** - chefões de fim de jogo.
- **Legendary Monsters** - variantes "elite" de estruturas e criaturas, com loot melhor e risco maior.
- **Born in Chaos** - hordas de criaturas corrompidas com tema sombrio.
- **Goblins Tyranny** - acampamentos de goblins para saquear.
- **Infectious** - zumbis mutantes (a infecção em si está desligada por script no pack).
- **Guard Villagers** - dá arma e armadura aos aldeões para se defenderem sozinhos.
- **Buddycards** - cartas colecionáveis de criaturas.

### 🏰 Civilização e construção

- **MineColonies** - construa e gerencie uma colônia inteira, com colonos que têm profissão e IA própria.
- **Structurize** (+ Blueprints) - o motor de construção do MineColonies, útil também sozinho para planejar construções grandes.
- **Handcrafted** e **MrCrayfish's Furniture Refurbished** - móveis e decoração.
- **Supplementaries** - dezenas de blocos decorativos e utilitários pequenos.
- **Chisels and Bits** - esculpe blocos em pedacinhos para formas que o Minecraft normal não permite.
- **Domum Ornamentum** - mais blocos decorativos, com foco em construção medieval/rústica.
- **Waystones** - pedras de teleporte espalhadas pelo mundo.
- **Quark** - pacote "vanilla+" com dezenas de pequenos adicionais.

### ⚔️ Combate e armas

- **Epic Fight** (Resurrection) - troca o combate padrão por um sistema de combos, esquiva e postura.
- **Better Combat** - ataques em arco e golpes mais naturais. Convive com o Epic Fight de propósito.
- **Iron's Spellbooks** - magia ofensiva com grimórios: fogo, gelo, raio, tudo customizável.
- **TACZ** - armas de fogo modernas funcionais, com mira e recarga.
- **Weapons of Miracles** - arsenal de armas estilizadas com habilidades próprias.
- **Simple Weapons** e **Fantasy Weapons** - armas corpo a corpo extras.
- **Relics** e **Artifacts** - itens únicos e lendários com efeitos especiais, bons de caçar como objetivo de longo prazo.

### 🔮 Magia

- **Ars Nouveau** (+ Creo, Elemental) - magia baseada em glifos que você combina para criar seu próprio feitiço.
- **Necronomicon** - grimório de magia sombria, temática de pacto e ritual.
- **Iron's Spellbooks** (+ Ice and Fire Spellbooks, Wind's Spellbooks, SomakeSpells e outros addons) - também entra aqui: é arma e magia ao mesmo tempo.

### 🍲 Comida e culinária

- **Farmer's Delight** (+ Aquaculture, Brazilian, Ender's, Chef's, Alex's, Ice and Fire, Aether Delight e mais) - culinária de verdade: corta, cozinha, empratado bonito. A base de um ecossistema de comida gigante no pack.
- **Mystical Agriculture** (+ Agradditions) - agricultura mágica: planta essência de ferro, colhe lingote.

### ⚙️ Tecnologia e automação

- **Create** (+ Confectionery, Stuff Additions, Enchantment Industry, Jetpack e vários addons) - engenharia mecânica visual: engrenagens, esteiras e contraptions que você monta peça por peça.
- **Mekanism** (+ Additions, Generators, Tools) - tecnologia industrial pesada, do gerador básico ao reator de fusão.
- **Steam 'n' Rails** - trilhos e trens funcionais, ótimo combo com o Create.

### 🎒 Armazenamento e utilidade

- **Sophisticated Backpacks** - mochila modular com upgrades (filtro automático, fornalha portátil e mais).
- **Traveler's Backpack** - mochila visível nas costas, com tema por bioma ou criatura.
- **Iron Chests** - baús de tier crescente.
- **Tom's Simple Storage** - armazenamento em rede.
- **JourneyMap** - mapa em tempo real, com waypoints e minimapa.

---

## 🎮 Avisos e créditos

- Alguns jars e resource packs foram modificados para se encaixar no modpack ou corrigir pequenos bugs.
- Este modpack reúne o trabalho de centenas de criadores da comunidade Minecraft. Todo o crédito pelos mods individuais pertence aos seus respectivos autores. Este repositório organiza, configura e adapta esse conteúdo, sem reivindicar autoria sobre o trabalho original de terceiros.
