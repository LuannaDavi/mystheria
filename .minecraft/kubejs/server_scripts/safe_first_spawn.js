// ============================================================
// safe_first_spawn.js  --  v1
// PROBLEMA: o mod Biome Spawn Point as vezes nao acha o bioma sorteado
// ("[Biome Spawn Point] Unable to find custom spawn point." no log) e o jogo
// cai no spawn padrao, que pode ser em pleno oceano, ao lado de um navio
// de estrutura cheio de mobs.
// O QUE FAZ: no PRIMEIRO login do jogador (mesmas protecoes do
// clear_starter_junk.js), espera ~4 s e, se ele estiver em bioma de oceano
// ou na agua, move para terra firme com o comando vanilla 'spreadplayers'.
// So age uma vez por jogador (marcador 'safe_spawn_<uuid>' nos dados do mundo).
// NAO TESTADO NO JOGO. Pressupostos a confirmar no log:
//   - player.server.runCommandSilent(...) existe nesta versao do KubeJS
//   - spreadplayers evita superficie liquida (comportamento vanilla)
// Se algo falhar, o erro aparece no log com o prefixo [safe_spawn].
// ============================================================

const SS_LIMITE_TICKS = 2400          // mesmo criterio do clear_starter_junk (2 min)
const SS_ESPERA_MS = 4000
const SS_FILA = []

function ssChave(p) { return 'safe_spawn_' + String(p.uuid) }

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
        SS_FILA.push({ player: player, quando: Date.now() + SS_ESPERA_MS })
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
        SS_FILA.splice(i, 1)
        try {
            let p = item.player
            let bioma = String(p.level.getBiome(p.blockPosition()))
            let naAgua = p.isInWaterOrRain() && p.isInWater()
            console.info('[safe_spawn] ' + p.username + ' bioma=' + bioma + ' naAgua=' + naAgua)
            if (bioma.includes('ocean') || naAgua) {
                p.server.runCommandSilent('spreadplayers 0 0 50 2500 false ' + p.username)
                console.info('[safe_spawn] spreadplayers executado para ' + p.username)
                p.tell('§eVoce foi levado para terra firme.')
            }
        } catch (e) {
            console.error('[safe_spawn] ERRO: ' + e)
        }
    }
})
