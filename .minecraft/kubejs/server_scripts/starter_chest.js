// ============================================================
// starter_chest.js  --  v2
// Coloca um bau com itens iniciais PERTO de onde o jogador esta, uma vez por jogador.
// v2 (corrige o erro "redeclaration of const CHAVE_ANTIGA_MUNDO"):
//  - Todos os scripts de server_scripts compartilham o MESMO escopo global; o clear_starter_junk.js
//    ja declara LIMITE_JA_JOGOU_TICKS e CHAVE_ANTIGA_MUNDO. Aqui todos os nomes ganharam o prefixo SC_
//    para nunca mais colidir.
//  - O bau agora e colocado ~7 s DEPOIS do login (fila no tick), para vir depois do safe_first_spawn.js
//    (que pode mover o jogador do oceano para terra aos ~4 s). Assim o bau fica onde o jogador realmente esta.
// Protecoes (iguais as do clear_starter_junk.js): so atua em jogador realmente novo
// (tempo de jogo <= 2 min) e nunca em mundo que ja tinha o marcador antigo.
// IDs conferidos nos jars: artifacts:whoopee_cushion e sophisticatedbackpacks:backpack.
// NAO TESTADO no jogo: se nao aparecer o bau, ver logs/kubejs/server.log (linhas [starter_chest]).
// Para mudar os itens/quantidades, editar a lista SC_ITENS.
// ============================================================

const SC_ITENS = [
    ['sophisticatedbackpacks:backpack', 1],
    ['minecraft:oak_log', 16],
    ['minecraft:stone_pickaxe', 1],
    ['minecraft:stone_axe', 1],
    ['minecraft:stone_sword', 1],
    ['artifacts:whoopee_cushion', 1],
    ['minecraft:apple', 8],
    ['minecraft:torch', 16]
]
const SC_LIMITE_TICKS = 2400
const SC_CHAVE_ANTIGA = 'pack_setup_done'
const SC_ESPERA_MS = 7000
const SC_FILA = []
// deslocamentos (x, z) tentados em ordem; o primeiro com chao livre e usado
const SC_DESLOCAMENTOS = [[3, 2], [-3, 2], [3, -2], [-3, -2], [4, 0], [0, 4], [-4, 0], [0, -4]]

function scChave(player) { return 'starter_chest_' + String(player.uuid) }

function scAcharLugar(level, px, py, pz) {
    for (let d of SC_DESLOCAMENTOS) {
        let x = Math.floor(px) + d[0]
        let z = Math.floor(pz) + d[1]
        for (let y = Math.floor(py) + 6; y >= Math.floor(py) - 6; y--) {
            let aqui = level.getBlock(x, y, z)
            let abaixo = level.getBlock(x, y - 1, z)
            let acima = level.getBlock(x, y + 1, z)
            if (aqui.id === 'minecraft:air' && acima.id === 'minecraft:air') {
                let b = String(abaixo.id)
                if (b !== 'minecraft:air' && b !== 'minecraft:water' && b !== 'minecraft:lava' && b !== 'minecraft:cave_air') {
                    return aqui
                }
                break   // topo do terreno nesta coluna nao serve; tenta o proximo deslocamento
            }
        }
    }
    return null
}

PlayerEvents.loggedIn(event => {
    let player = event.player
    try {
        let worldData = player.server.overworld().getPersistentData()
        if (worldData.getBoolean(scChave(player))) return
        if (worldData.getBoolean(SC_CHAVE_ANTIGA)) {
            worldData.putBoolean(scChave(player), true)
            return
        }
        let ticks = -1
        try { ticks = Number(player.stats.playTime) } catch (e2) { console.error('[starter_chest] nao li playTime: ' + e2) }
        if (!(ticks >= 0) || ticks > SC_LIMITE_TICKS) {
            worldData.putBoolean(scChave(player), true)
            console.info('[starter_chest] ' + player.username + ': nao e jogador novo (playTime=' + ticks + ')')
            return
        }
        for (let e of SC_FILA) {
            if (e.nome === String(player.username)) { e.player = player; e.quando = Date.now() + SC_ESPERA_MS; return }
        }
        SC_FILA.push({ nome: String(player.username), player: player, quando: Date.now() + SC_ESPERA_MS })
        console.info('[starter_chest] ' + player.username + ' na fila')
    } catch (e) {
        console.error('[starter_chest] ERRO no loggedIn: ' + e)
    }
})

ServerEvents.tick(event => {
    if (SC_FILA.length === 0) return
    let agora = Date.now()
    for (let i = SC_FILA.length - 1; i >= 0; i--) {
        let item = SC_FILA[i]
        if (agora < item.quando) continue
        SC_FILA.splice(i, 1)
        try {
            let player = item.player
            let worldData = player.server.overworld().getPersistentData()
            if (worldData.getBoolean(scChave(player))) continue
            let lugar = scAcharLugar(player.level, player.x, player.y, player.z)
            if (lugar === null) {
                console.error('[starter_chest] sem lugar livre perto de ' + player.username + '; tenta de novo no proximo login')
                continue
            }
            lugar.set('minecraft:chest')
            let be = lugar.entity
            for (let k = 0; k < SC_ITENS.length; k++) {
                be.setItem(k, Item.of(SC_ITENS[k][0], SC_ITENS[k][1]))
            }
            be.setChanged()
            worldData.putBoolean(scChave(player), true)
            console.info('[starter_chest] bau colocado em ' + lugar.x + ' ' + lugar.y + ' ' + lugar.z + ' para ' + player.username)
            player.tell('Ha um bau com itens iniciais aqui perto.')
        } catch (e) {
            console.error('[starter_chest] ERRO: ' + e)
        }
    }
})
