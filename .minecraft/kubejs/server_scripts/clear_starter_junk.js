// ============================================================
// clear_starter_junk.js  --  v8
// Limpa o inventario do jogador na PRIMEIRA entrada em um mundo e entrega o
// Manual de Sobrevivencia.
//
// Mudanca em relacao a v7: o tempo agora e medido pelo RELOGIO (Date.now()), nao
// em ticks. Na v7, com o servidor travado (TPS muito baixo ao gerar terreno),
// os 300 ticks da janela levavam minutos e outros mods entregavam itens nesse
// meio-tempo. Aqui a limpeza roda 1 vez por segundo REAL, 15 vezes.
// O marcador do mundo so e gravado NO FIM, entao uma entrada interrompida
// reinicia a limpeza em vez de ser perdida.
//
// APIs (todas ja usadas e vistas funcionando no seu latest.log da v7):
// PlayerEvents.loggedIn, ServerEvents.tick, getPersistentData,
// getInventory().clearContent(), player.give, Item.of(id, nbt), console.info/error.
// ============================================================

const LIVRO_ID = 'patchouli:manual_sobrevivencia'   // livro EXTERNO: pasta .minecraft\patchouli_books\manual_sobrevivencia
const PASSOS_TOTAIS = 15                            // 15 limpezas, 1 por segundo real
const INTERVALO_MS = 1000

// objeto mutavel: nada de reatribuir variaveis do escopo do script
const ESTADO = { fila: [] }

PlayerEvents.loggedIn(event => {
    let player = event.player
    try {
        let worldData = player.server.overworld().getPersistentData()
        let feito = worldData.getBoolean('pack_setup_done')
        console.info('[clear_starter] loggedIn: jogador=' + player.username + ' pack_setup_done=' + feito)

        if (feito) return

        for (let e of ESTADO.fila) {
            if (e.nome === String(player.username)) return   // ja esta na fila
        }

        player.getInventory().clearContent()
        ESTADO.fila.push({
            nome: String(player.username),
            player: player,
            passos: 0,
            proximo: Date.now() + INTERVALO_MS
        })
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
            console.info('[clear_starter] passo ' + e.passos + '/' + PASSOS_TOTAIS)

            if (e.passos >= PASSOS_TOTAIS) {
                e.player.give(Item.of('patchouli:guide_book', { 'patchouli:book': LIVRO_ID }))
                e.player.server.overworld().getPersistentData().putBoolean('pack_setup_done', true)
                e.player.tell(Text.gold('Seu inventário foi limpo dos itens de tutorial padrão dos mods.'))
                e.player.tell(Text.gold('Você recebeu o Manual de Sobrevivência do modpack!'))
                console.info('[clear_starter] FIM: livro entregue (' + LIVRO_ID + ')')
                ESTADO.fila.splice(i, 1)
            }
        } catch (err) {
            console.error('[clear_starter] ERRO no tick: ' + err)
            ESTADO.fila.splice(i, 1)   // nao ficar em loop de erro
        }
    }
})
