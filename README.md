# 🐉 Projeto Mine-2 - "sem nome definido"

Um modpack de Minecraft focado em **fantasia, aventura e tecnologia**, com cerca de 300 mods de conteúdo (351 arquivos, contando as bibliotecas) que cobrem civilização, magia, exploração, combate, culinária e construção, tudo amarrado por uma progressão própria de missões.

![Minecraft](https://img.shields.io/badge/Minecraft-1.20.1-62B47A?style=flat-square)
![Forge](https://img.shields.io/badge/Forge-47.4.20-3C5A99?style=flat-square)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=flat-square)

## 📑 Índice

1. [Requisitos](#-requisitos)
2. [Instalação](#-instalação)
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
| **Java** | 21 ou superior |
| **RAM recomendada** | 8-10 GB alocados no mínimo (pack pesado, com muitos mods de worldgen e efeitos visuais) |
| **Espaço em disco** | ~5 GB (mods + resourcepacks + saves) |

---

## 🚀 Instalação

1. Coloque todos os jars de `.minecraft/mods` na pasta `mods` do seu jogo e abra o jogo **uma vez**. É esperado que dê erro: isso serve para o jogo criar as pastas de datapacks e configurações.
2. Feche o jogo e copie as pastas `data` e `server_scripts` de `.minecraft/kubejs` para a pasta do KubeJS dentro da sua `.minecraft`.
3. Copie as configurações básicas da pasta `.minecraft/configureddefaults`.
4. (Recomendado) Ajuste a memória do launcher com os argumentos de `config_launcher.txt`, escolhendo a versão certa para os GB de RAM do seu PC.

> 🛠️ O repositório espelha a estrutura de uma pasta `.minecraft`, então cada caminho citado acima existe aqui com o mesmo nome.

### ✅ Missões do FTB Quests não carregam?

As missões já estão em `.minecraft/config/ftbquests/quests/`. Se elas não aparecerem no jogo, faça este passo extra:

1. Abra o jogo, crie um mundo, abra o menu do FTB Quests e ative o **modo de edição**.
2. Crie uma missão qualquer (não precisa fazer sentido), só para a pasta de quests ser gerada.
3. **Saia do modo de edição** em seguida, para não estragar a experiência de jogo.
4. Copie os arquivos de `.minecraft/config/ftbquests/quests/` para a pasta do FTB Quests dentro de `config`, garantindo que os capítulos fiquem na subpasta `chapters`.

---

## 🗂️ Estrutura do repositório

| Caminho | O que tem |
|---|---|
| `.minecraft/mods/` | Todos os jars do modpack, numa pasta só, prontos para copiar |
| `.minecraft/config/` | Configurações de mods (Distant Horizons, Ice and Fire, Lucky Block, etc.) e as missões em `ftbquests/quests/` |
| `.minecraft/configureddefaults/` | Configurações iniciais copiadas só se ainda não existirem (inclui `options.txt` com as teclas) |
| `.minecraft/kubejs/` | Scripts, datapacks e ajustes de loot, mobs e estruturas |
| `.minecraft/resourcepacks/` | Resource packs opcionais |
| `jars corrigidos/` | Cópias de jars ajustados à mão. **Não precisa baixar**, existe só por organização |
| `config_launcher.txt` | Argumentos de memória/GC para o launcher (versões de 8 GB e 16 GB) |
| `lista-de-mods.txt` | Lista simples dos jars do pack |
| `LISTA-DE-MODS-POR-CATEGORIA.txt` / `.pdf` | Todos os mods organizados por categoria, com o jar de cada um |

### O que os scripts do KubeJS fazem

- **Início de jogo:** limpam o inventário inicial e entregam o *Manual de Sobrevivência* (o livro-guia do pack).
- **Loot:** reforçam o loot de vilas, masmorras e estruturas e dos baús de dragão.
- **Mobs:** reduzem a frequência de spawn natural de monstros e equipam mobs e guardas.
- **Infectious:** desligam a infecção e os efeitos de radiação do mod, e cortam uma entidade auxiliar que causava lag.
- **Aether:** uma rede de segurança contra queda no vazio.

---

## 💡 Dicas úteis

- **Mochilas:** o pack tem três mods de mochila diferentes, e elas **não se sobrepõem**:
  - *Camping* → equipa no Curios
  - *Traveler's Backpack* → equipa com botão direito
  - *Sophisticated Backpacks* → não precisa estar equipada, basta estar no inventário
- **Teclas:** se o `options.txt` não funcionar dentro de `configureddefaults`, tente colocá-lo em `defaultconfigs` ou solto direto na pasta `.minecraft`. A versão para **Mac ainda não foi feita**: usuários de Mac precisam configurar as teclas manualmente.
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

O pack tem uma progressão própria, organizada em **8 grupos e 28 capítulos**, cobrindo praticamente todo o conteúdo relevante. Não é só "mate X, colete Y": cada capítulo tem sua própria introdução e tom, e as recompensas misturam itens de mods diferentes. O capítulo final só abre depois de todos os outros.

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

Um raio-x dos mods que mais moldam a experiência: os que trazem mundos, criaturas, itens e sistemas novos de verdade. Bibliotecas, compats e mods só de script ficaram de fora desta lista. A lista completa, por categoria, está em [`LISTA-DE-MODS-POR-CATEGORIA.txt`](LISTA-DE-MODS-POR-CATEGORIA.txt) (também em PDF).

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
