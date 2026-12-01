// ============================================================
// aether_void_safety_net.js
// Impede perda permanente de itens/entidades que caem no vazio
// do Aether fora da area coberta pela tag de bioma
// "aether:fall_to_overworld".
//
// CAUSA RAIZ CONFIRMADA (decompilacao de aether-1.20.1-1.5.2):
// com.aetherteam.aether.mixin.mixins.common.EntityMixin injeta
// logica no tick() de TODA entidade (incluindo projeteis
// arremessados, tipo tridente) que, ao cair abaixo do limite
// minimo de construcao do Aether, verifica se o BIOMA naquela
// posicao tem a tag "aether:fall_to_overworld". So entao
// teletransporta a entidade de volta pro Overworld.
//
// Isso significa que caindo sobre uma lacuna entre ilhas (fora
// de qualquer bioma "oficial" do Aether), a protecao NAO
// dispara -- a entidade cai no vazio de verdade e e destruida
// pela remocao padrao do motor do jogo, antes mesmo de
// encantamentos tipo Lealdade terem chance de agir.
//
// Esse script e uma rede de seguranca REDUNDANTE: verifica
// periodicamente se existe alguma entidade no Aether bem abaixo
// do limite minimo de construcao (mais fundo do que o mod
// normalmente deixaria, dando tempo da protecao original do mod
// agir primeiro se for o caso) e teleporta ela de volta pro
// Overworld manualmente, cobrindo o buraco da checagem de bioma.
//
// API confirmada via decompilacao do kubejs-forge-2001.6.5-build.26.jar:
//   - ServerEvents.tick
//   - entity.teleportTo(dimension, x, y, z, yaw, pitch)
// Dimension ID confirmado via log do jogo: aether:the_aether
// ============================================================

let tickCounter = 0

ServerEvents.tick(event => {
    tickCounter++
    if (tickCounter % 10 !== 0) return // checa a cada 10 ticks, nao todo tick

    let aetherLevel = event.server.getLevel('aether:the_aether')
    if (!aetherLevel) return // mundo nao tem o Aether carregado ainda

    let minY = aetherLevel.getMinBuildHeight()
    // da uma margem de 15 blocos abaixo do limite, pra dar tempo
    // da protecao original do mod (baseada em bioma) agir primeiro
    let threshold = minY - 15

    aetherLevel.getAllEntities().forEach(entity => {
        if (entity.getY() >= threshold) return
        if (entity.isPlayer()) return // jogador ja e coberto pelo mod original

        // joga de volta pro overworld, na mesma posicao X/Z, numa
        // altura seguramente alta (320) pra nao reaparecer preso
        // dentro de bloco
        entity.teleportTo('minecraft:overworld', entity.getX(), 320, entity.getZ(), 0, 0)
    })
})
