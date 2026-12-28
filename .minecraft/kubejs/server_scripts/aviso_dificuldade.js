// aviso_dificuldade.js
// Avisa no chat, para TODOS os jogadores, SO no momento em que a vida dos mobs
// aumenta (mod Dangerous Forge). O aviso do proprio mod fica desligado
// (enableChatAnnouncements = false em config/dangerous-common.toml) porque ele
// tambem mostra um bloco de estatisticas a cada login/dormida/morte.
//
// A conta e a mesma do mod (lida no jar 1.5.2):
//   multiplicador = min(MAX, BASE + floor(dia / DIAS_POR_AUMENTO) * AUMENTO)
//   dia = tempo do mundo (overworld) / 24000
// IMPORTANTE: se mudar daysPerIncrement, healthMultiplierIncrement,
// baseHealthMultiplier ou maxHealthMultiplier no dangerous-common.toml,
// mude os mesmos numeros aqui.
// NAO TESTADO NO JOGO. Se nada aparecer, procure "[aviso_dificuldade]" no latest.log.

const AD_BASE = 1.0
const AD_AUMENTO = 0.2
const AD_DIAS_POR_AUMENTO = 30
const AD_MAX = 5.0
const AD_CHAVE = 'mysth_aviso_dificuldade_passo' // guarda o ultimo degrau ja avisado

function adMultiplicador(passo) {
    return Math.min(AD_MAX, AD_BASE + passo * AD_AUMENTO)
}

ServerEvents.tick(event => {
    if (event.server.tickCount % 100 !== 0) return // checa a cada 5 s
    let mundo = event.server.overworld()
    let dados = mundo.getPersistentData()
    let dia = Math.floor(mundo.getDayTime() / 24000)
    let passo = Math.floor(dia / AD_DIAS_POR_AUMENTO)

    // Primeira execucao neste mundo: so memoriza o degrau atual, sem avisar.
    if (!dados.contains(AD_CHAVE)) {
        dados.putInt(AD_CHAVE, passo)
        console.info('[aviso_dificuldade] iniciado no dia ' + dia + ', degrau ' + passo)
        return
    }

    let ultimo = dados.getInt(AD_CHAVE)
    if (passo <= ultimo) return // sem aumento (ou tempo voltou): nao avisa

    let antes = adMultiplicador(ultimo)
    let agora = adMultiplicador(passo)
    dados.putInt(AD_CHAVE, passo)
    if (agora <= antes) return // ja estava no teto: nada mudou

    let msg
    if (agora >= AD_MAX) {
        msg = 'Os inimigos alcançaram a FORMA FINAL! Vida dos mobs: x' + agora.toFixed(1) + ' (dia ' + dia + ').'
    } else {
        let faltam = AD_DIAS_POR_AUMENTO * (passo + 1) - dia
        msg = 'Os inimigos ficaram mais PERIGOSOS! Vida dos mobs: x' + antes.toFixed(1) + ' → x' + agora.toFixed(1) +
              ' (dia ' + dia + '). Próximo aumento em ' + faltam + ' dias.'
    }
    console.info('[aviso_dificuldade] ' + msg)
    event.server.getPlayerList().getPlayers().forEach(p => p.tell(Text.red(msg)))
})
