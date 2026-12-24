// ============================================================
// clear_starter_junk.js  --  v11 (baseado na v10)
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
// v11: protege mundos antigos. So limpa quem e realmente novo: ignora o jogador se o
// mundo ja tem o marcador antigo 'pack_setup_done' OU se o tempo de jogo dele passa de
// 2 min (player.stats.playTime). Se nao conseguir ler o tempo, NAO limpa.
// ============================================================

const LIVRO_ID = 'patchouli:manual_sobrevivencia'
const PASSOS_TOTAIS = 15
const INTERVALO_MS = 1000
const ESTADO = { fila: [] }
// Jogador com mais que isso de tempo de jogo (em ticks; 2400 = 2 min) ja jogou
// neste mundo antes do script existir -> NUNCA limpa. O processo todo dura 15 s
// (300 ticks), entao 2400 cobre com folga quem sai e volta durante a janela.
const LIMITE_JA_JOGOU_TICKS = 2400
const CHAVE_ANTIGA_MUNDO = 'pack_setup_done'   // marcador unico do mundo usado pelas versoes antigas

function chave(player) { return 'pack_setup_' + String(player.uuid) }

PlayerEvents.loggedIn(event => {
    let player = event.player
    try {
        let worldData = player.server.overworld().getPersistentData()
        let feito = worldData.getBoolean(chave(player))
        console.info('[clear_starter] loggedIn: ' + player.username + ' feito=' + feito)
        if (feito) return

        // PROTECAO DE MUNDOS ANTIGOS --------------------------------------
        // 1) Mundo que ja rodou uma versao antiga do script (marcador unico do mundo).
        if (worldData.getBoolean(CHAVE_ANTIGA_MUNDO)) {
            worldData.putBoolean(chave(player), true)
            console.info('[clear_starter] ' + player.username + ': mundo ja tinha o marcador antigo; nao mexendo')
            return
        }
        // 2) Jogador que ja jogou neste mundo (mundo anterior ao script).
        //    Se NAO der pra ler o tempo de jogo, assume que ja jogou: na duvida, nao apaga.
        let ticksJogados = -1
        try {
            ticksJogados = Number(player.stats.playTime)
        } catch (e2) {
            console.error('[clear_starter] nao consegui ler o tempo de jogo: ' + e2)
        }
        if (!(ticksJogados >= 0) || ticksJogados > LIMITE_JA_JOGOU_TICKS) {
            worldData.putBoolean(chave(player), true)
            console.info('[clear_starter] ' + player.username + ': ja jogou antes (playTime=' + ticksJogados + '); nao mexendo')
            return
        }
        console.info('[clear_starter] ' + player.username + ': jogador novo (playTime=' + ticksJogados + ')')
        // -----------------------------------------------------------------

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
                e.player.tell(Text.gold('Você recebeu o Manual de Mysthéria!'))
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
