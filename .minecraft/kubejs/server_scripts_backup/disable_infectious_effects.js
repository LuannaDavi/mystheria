// kubejs/server_scripts/disable_infectious_effects.js
// Desativa os efeitos de Radiacao e Infeccao do mod Infectious.
// Roda no fim do tick do servidor, depois do tick das entidades.
// IMPORTANTE: usar "let" dentro do evento. No KubeJS, "const" aqui
// pode falhar com "redeclaration" a partir do segundo tick.

ServerEvents.tick(event => {
    let registro = Utils.getRegistry(Utils.id('minecraft:mob_effect'))
    let radiacao = registro.getValue(Utils.id('infectious:radiation'))
    let infeccao = registro.getValue(Utils.id('infectious:infection'))

    event.server.getPlayerList().getPlayers().forEach(player => {
        if (radiacao && player.potionEffects.isActive(radiacao)) {
            player.removeEffect(radiacao)
        }
        if (infeccao && player.potionEffects.isActive(infeccao)) {
            player.removeEffect(infeccao)
        }
    })
})
