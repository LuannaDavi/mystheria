// ============================================================
// safe_first_spawn.js  --  v2
// PROBLEMA: o mod Biome Spawn Point as vezes nao acha o bioma sorteado
// ("[Biome Spawn Point] Unable to find custom spawn point.") e o jogo cai no
// spawn padrao, que pode ser em pleno oceano.
//
// BUG DA v1 (por que mandou o jogador a +4000 blocos e travou o servidor):
//  1) 'spreadplayers 0 0 50 2500' e centrado na ORIGEM DO MUNDO (0,0), nao no
//     jogador. Com o Biome Spawn Point o spawn pode estar a milhares de blocos
//     da origem; o jogador foi sorteado num quadrado de +-2500 ao redor de 0,0.
//  2) Cada tentativa do spreadplayers carrega/gera chunks NA THREAD DO SERVIDOR.
//     Em area de oceano (biomas vastos) sao ate 10000 tentativas, cada uma
//     gerando terreno longe do spawn -> o tick nunca termina.
//
// O QUE FAZ A v2 (sem nunca gerar terreno longe):
//  - Mesmas protecoes da v1 (so 1o login; so jogador novo; marcador por jogador).
//  - So age se o jogador estiver em bioma de oceano/rio ou na agua.
//  - PROCURA terra olhando apenas o BIOMA (getBiome, que nao gera chunk) em aneis
//    ao redor do JOGADOR, um anel por tick, ate SS_RAIO_MAX blocos.
//    So aceita biomas da lista de spawn do Biome Spawn Point.
//  - Achando, usa spreadplayers num raio PEQUENO (SS_RAIO_FINAL) ao redor do
//    ponto escolhido. Nao achando, NAO move ninguem (melhor ficar do que travar).
//  - Cada jogador tem no maximo 1 tentativa.
// NAO TESTADO NO JOGO. Log com prefixo [safe_spawn]:
//   'procurando', 'achou terra em x z (bioma)', 'spreadplayers executado',
//   'sem terra ate N blocos; mantido onde estava'.
// Metodos usados (ja usados na v1): player.server.runCommandSilent, player.level.getBiome,
//   player.blockPosition(), BlockPos.offset(x,y,z), player.tell, player.isInWater().
// ============================================================

let SS_LIMITE_TICKS = 2400          // jogador com mais de 2 min de jogo = nao e novo
let SS_ESPERA_MS = 4000             // espera apos o login
let SS_ANEIS = [96, 192, 320, 480, 700, 1000, 1400]   // raios (blocos) testados, um por tick
let SS_ANGULOS = 24                 // direcoes por anel
let SS_RAIO_FINAL = 24              // raio do spreadplayers final (pequeno de proposito)
// Biomas aceitos como destino = os ligados em config/biomespawnpoint/spawnbiomes.txt
let SS_TERRA = [
    'minecraft:badlands', 'minecraft:bamboo_jungle', 'minecraft:beach',
    'minecraft:birch_forest', 'minecraft:cherry_grove', 'minecraft:dark_forest',
    'minecraft:desert', 'minecraft:eroded_badlands', 'minecraft:flower_forest',
    'minecraft:forest', 'minecraft:frozen_peaks', 'minecraft:grove',
    'minecraft:ice_spikes', 'minecraft:jagged_peaks', 'minecraft:jungle',
    'minecraft:mangrove_swamp', 'minecraft:meadow', 'minecraft:mushroom_fields',
    'minecraft:old_growth_birch_forest', 'minecraft:old_growth_pine_taiga', 'minecraft:old_growth_spruce_taiga',
    'minecraft:plains', 'minecraft:savanna', 'minecraft:savanna_plateau',
    'minecraft:snowy_beach', 'minecraft:snowy_plains', 'minecraft:snowy_slopes',
    'minecraft:snowy_taiga', 'minecraft:sparse_jungle', 'minecraft:stony_peaks',
    'minecraft:stony_shore', 'minecraft:sunflower_plains', 'minecraft:swamp',
    'minecraft:taiga', 'minecraft:windswept_forest', 'minecraft:windswept_gravelly_hills',
    'minecraft:windswept_hills', 'minecraft:windswept_savanna', 'minecraft:wooded_badlands',
    'biomeswevegone:allium_shrubland', 'biomeswevegone:amaranth_grassland', 'biomeswevegone:araucaria_savanna',
    'biomeswevegone:aspen_boreal', 'biomeswevegone:atacama_outback', 'biomeswevegone:baobab_savanna',
    'biomeswevegone:bayou', 'biomeswevegone:black_forest', 'biomeswevegone:canadian_shield',
    'biomeswevegone:cika_woods', 'biomeswevegone:coconino_meadow', 'biomeswevegone:coniferous_forest',
    'biomeswevegone:crag_gardens', 'biomeswevegone:cypress_swamplands', 'biomeswevegone:cypress_wetlands',
    'biomeswevegone:dacite_ridges', 'biomeswevegone:dacite_shore', 'biomeswevegone:ebony_woods',
    'biomeswevegone:enchanted_tangle', 'biomeswevegone:eroded_borealis', 'biomeswevegone:firecracker_chaparral',
    'biomeswevegone:forgotten_forest', 'biomeswevegone:fragment_jungle', 'biomeswevegone:frosted_coniferous_forest',
    'biomeswevegone:frosted_taiga', 'biomeswevegone:howling_peaks', 'biomeswevegone:ironwood_gour',
    'biomeswevegone:jacaranda_jungle', 'biomeswevegone:lush_stacks', 'biomeswevegone:maple_taiga',
    'biomeswevegone:mojave_desert', 'biomeswevegone:orchard', 'biomeswevegone:overgrowth_woodlands',
    'biomeswevegone:prairie', 'biomeswevegone:pumpkin_valley', 'biomeswevegone:rainbow_beach',
    'biomeswevegone:red_rock_peaks', 'biomeswevegone:red_rock_valley', 'biomeswevegone:redwood_thicket',
    'biomeswevegone:rose_fields', 'biomeswevegone:rugged_badlands', 'biomeswevegone:sakura_grove',
    'biomeswevegone:shattered_glacier', 'biomeswevegone:sierra_badlands', 'biomeswevegone:skyris_vale',
    'biomeswevegone:temperate_grove', 'biomeswevegone:tropical_rainforest', 'biomeswevegone:white_mangrove_marshes',
    'biomeswevegone:windswept_desert', 'biomeswevegone:zelkova_forest', 'goodending:marshy_swamp', 'goodending:oak_hammock_forest'
]
let SS_FILA = []

function ssChave(p) { return 'safe_spawn_' + String(p.uuid) }

function ssBiomaEhAgua(texto) {
    return texto.includes('ocean') || texto.includes('river') || texto.includes('_sea') || texto.includes('beach')
}

function ssBiomaEhTerraBoa(texto) {
    for (let i = 0; i < SS_TERRA.length; i++) {
        if (texto.includes(SS_TERRA[i])) return true
    }
    return false
}

PlayerEvents.loggedIn(event => {
    let player = event.player
    try {
        let wd = player.server.overworld().getPersistentData()
        if (wd.getBoolean(ssChave(player))) return
        let ticks = -1
        try { ticks = Number(player.stats.playTime) } catch (e2) {}
        wd.putBoolean(ssChave(player), true)          // so tenta uma vez
        if (!(ticks >= 0) || ticks > SS_LIMITE_TICKS) {
            console.info('[safe_spawn] ' + player.username + ': nao e jogador novo; nao mexendo')
            return
        }
        SS_FILA.push({ player: player, quando: Date.now() + SS_ESPERA_MS, anel: -1, base: null })
        console.info('[safe_spawn] ' + player.username + ' na fila')
    } catch (e) {
        console.error('[safe_spawn] ERRO no loggedIn: ' + e)
    }
})

ServerEvents.tick(event => {
    if (SS_FILA.length === 0) return
    let agora = Date.now()
    for (let i = SS_FILA.length - 1; i >= 0; i--) {
        let item = SS_FILA[i]
        if (agora < item.quando) continue
        let remover = false
        try {
            let p = item.player
            if (item.anel === -1) {
                // 1a passada: decide se precisa mover
                let bioma = String(p.level.getBiome(p.blockPosition()))
                let naAgua = false
                try { naAgua = p.isInWater() } catch (e3) {}
                console.info('[safe_spawn] ' + p.username + ' bioma=' + bioma + ' naAgua=' + naAgua)
                if (!(ssBiomaEhAgua(bioma) || naAgua)) {
                    remover = true
                } else {
                    item.base = p.blockPosition()
                    item.anel = 0
                    console.info('[safe_spawn] procurando terra ao redor de ' + p.username)
                }
            } else if (item.anel >= SS_ANEIS.length) {
                console.info('[safe_spawn] ' + p.username + ': sem terra ate ' + SS_ANEIS[SS_ANEIS.length - 1] + ' blocos; mantido onde estava')
                remover = true
            } else {
                // 1 anel por tick: so consulta bioma (nao gera chunk)
                let r = SS_ANEIS[item.anel]
                let achou = false
                for (let a = 0; a < SS_ANGULOS && !achou; a++) {
                    let ang = (Math.PI * 2 * a) / SS_ANGULOS
                    let dx = Math.round(Math.cos(ang) * r)
                    let dz = Math.round(Math.sin(ang) * r)
                    let alvo = item.base.offset(dx, 0, dz)
                    let b = String(p.level.getBiome(alvo))
                    if (ssBiomaEhTerraBoa(b)) {
                        achou = true
                        let x = alvo.x, z = alvo.z
                        console.info('[safe_spawn] achou terra em ' + x + ' ' + z + ' (' + b + ') a ' + r + ' blocos')
                        p.server.runCommandSilent('spreadplayers ' + x + ' ' + z + ' 2 ' + SS_RAIO_FINAL + ' false ' + p.username)
                        console.info('[safe_spawn] spreadplayers executado para ' + p.username)
                        p.tell('§eVoce foi levado para terra firme.')
                    }
                }
                if (achou) remover = true
                else item.anel++
            }
        } catch (e) {
            console.error('[safe_spawn] ERRO: ' + e)
            remover = true
        }
        if (remover) SS_FILA.splice(i, 1)
    }
})
