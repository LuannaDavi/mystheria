// ============================================================
// clear_starter_junk.js  --  v10 (baseado na v9)
// Novidade v10: junto com o Manual de Sobrevivencia, entrega o item
// 'bookofdragons:book_of_dragons' (o Manual de Dragoes), para ninguem ficar
// sem ele. A conquista raiz do mod dispara por inventory_changed, entao ela
// tambem e concedida.
// Mudancas em relacao a v8:
//  1) O marcador agora e POR JOGADOR (chave 'pack_setup_<uuid>' nos dados do mundo),
//     nao mais um unico marcador do mundo. Assim, em servidor/LAN, cada pessoa
//     que entra pela primeira vez recebe a limpeza e o livro.
//  2) Se o jogador sair e voltar durante os 15 s, a fila passa a usar o objeto
//     do jogador NOVO (antes ficava com o antigo e o livro se perdia).
// Continua so usando funcoes que ja estao na v8: getPersistentData, getBoolean,
// putBoolean, getInventory().clearContent(), give, Item.of, tell, console.
// ATENCAO: o script NAO sabe se o jogador ja jogou antes neste mundo. Em um mundo
// antigo (sem o marcador) ele vai limpar o inventario na primeira entrada.
// ============================================================

const LIVRO_ID = 'patchouli:manual_sobrevivencia'
const PASSOS_TOTAIS = 15
const INTERVALO_MS = 1000
const ESTADO = { fila: [] }

function chave(player) { return 'pack_setup_' + String(player.uuid) }

PlayerEvents.loggedIn(event => {
    let player = event.player
    try {
        let worldData = player.server.overworld().getPersistentData()
        let feito = worldData.getBoolean(chave(player))
        console.info('[clear_starter] loggedIn: ' + player.username + ' feito=' + feito)
        if (feito) return

        player.getInventory().clearContent()

        for (let e of ESTADO.fila) {
            if (e.nome === String(player.username)) {
                e.player = player                       // usa o objeto novo
                e.proximo = Date.now() + INTERVALO_MS
                console.info('[clear_starter] reentrou na janela; fila atualizada')
                return
            }
        }
        ESTADO.fila.push({ nome: String(player.username), player: player, passos: 0, proximo: Date.now() + INTERVALO_MS })
        console.info('[clear_starter] na fila; tamanho=' + ESTADO.fila.length)
    } catch (e) {
        console.error('[clear_starter] ERRO no loggedIn: ' + e)
    }
})

ServerEvents.tick(event => {
    if (ESTADO.fila.length === 0) return
    let agora = Date.now()
    for (let i = ESTADO.fila.length - 1; i >= 0; i--) {
        let e = ESTADO.fila[i]
        if (agora < e.proximo) continue
        try {
            e.player.getInventory().clearContent()
            e.passos++
            e.proximo = agora + INTERVALO_MS
            console.info('[clear_starter] ' + e.nome + ' passo ' + e.passos + '/' + PASSOS_TOTAIS)
            if (e.passos >= PASSOS_TOTAIS) {
                e.player.give(Item.of('patchouli:guide_book', { 'patchouli:book': LIVRO_ID }))
                e.player.give(Item.of('bookofdragons:book_of_dragons'))
                e.player.server.overworld().getPersistentData().putBoolean(chave(e.player), true)
                e.player.tell(Text.gold('Seu inventário foi limpo dos itens de tutorial padrão dos mods.'))
                e.player.tell(Text.gold('Você recebeu o Manual de Sobrevivência do modpack!'))
                e.player.tell(Text.gold('Você também recebeu o Book of Dragons (Manual de Dragões).'))
                console.info('[clear_starter] FIM: livro entregue a ' + e.nome)
                ESTADO.fila.splice(i, 1)
            }
        } catch (err) {
            console.error('[clear_starter] ERRO no tick: ' + err)
            ESTADO.fila.splice(i, 1)
        }
    }
})
