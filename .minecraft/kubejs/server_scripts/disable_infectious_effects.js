// disable_infectious_effects.js  (v2: 22/12/2026, NAO TESTADO no jogo)
// Remove Radiation e Infection dos jogadores. Mesma regra de antes (todo tick);
// a unica mudanca e que os efeitos sao buscados no registro UMA vez, nao 20x por segundo.

let mysRadiation = null
let mysInfection = null
let mysEffectsLoaded = false

ServerEvents.tick(event => {
    if (!mysEffectsLoaded) {
        const reg = Utils.getRegistry(Utils.id('minecraft:mob_effect'))
        mysRadiation = reg.getValue(Utils.id('infectious:radiation'))
        mysInfection = reg.getValue(Utils.id('infectious:infection'))
        mysEffectsLoaded = true
    }
    if (!mysRadiation && !mysInfection) return

    event.server.getPlayerList().getPlayers().forEach(player => {
        if (mysRadiation && player.potionEffects.isActive(mysRadiation)) player.removeEffect(mysRadiation)
        if (mysInfection && player.potionEffects.isActive(mysInfection)) player.removeEffect(mysInfection)
    })
})
