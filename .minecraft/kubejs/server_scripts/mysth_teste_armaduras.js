// kubejs/server_scripts/mysth_teste_armaduras.js
// Ferramenta de TESTE: veste um conjunto de armadura por vez.
// /mysth_armadura proxima | anterior   (so no criativo, com cheats)
// ATENCAO: substitui a armadura vestida. Use um mundo de teste.

let ArmorItem = Java.loadClass('net.minecraft.world.item.ArmorItem')
let mysthConjuntos = null
let mysthPosicao = -1

function mysthMontar() {
    let mapa = {}
    Item.getTypeList().forEach(entrada => {
        let id = String(entrada)
        let item = Item.of(id).item
        if (!(item instanceof ArmorItem)) return
        let chave = id.replace(/_(helmet|chestplate|leggings|boots|hood|mask|hat|crown|robe|tunic|pants|greaves)$/, '')
        if (!mapa[chave]) mapa[chave] = {}
        mapa[chave][String(item.getEquipmentSlot().getName())] = id
    })
    return Object.keys(mapa).sort().map(chave => ({ nome: chave, pecas: mapa[chave] }))
}

function mysthVestir(player, passo) {
    if (!player.isCreative()) {
        player.tell('Entre no modo criativo num mundo de teste.')
        return 0
    }
    if (mysthConjuntos === null) mysthConjuntos = mysthMontar()
    let total = mysthConjuntos.length
    if (total === 0) return 0
    mysthPosicao = (mysthPosicao + passo + total) % total
    let conjunto = mysthConjuntos[mysthPosicao]
    let texto = (mysthPosicao + 1) + '/' + total + ' ' + conjunto.nome
    // anota ANTES de vestir: se o jogo fechar, o log mostra o culpado
    console.info('[MYSTH-ARMADURA] vestindo ' + texto)
    let slots = ['head', 'chest', 'legs', 'feet']
    slots.forEach(slot => {
        let id = conjunto.pecas[slot] || 'minecraft:air'
        player.server.runCommandSilent('item replace entity ' + player.username + ' armor.' + slot + ' with ' + id)
    })
    player.tell(texto)
    return 1
}

ServerEvents.commandRegistry(event => {
    let Commands = event.commands
    event.register(Commands.literal('mysth_armadura')
        .requires(source => source.hasPermission(2))
        .then(Commands.literal('proxima').executes(ctx => mysthVestir(ctx.source.player, 1)))
        .then(Commands.literal('anterior').executes(ctx => mysthVestir(ctx.source.player, -1))))
})
