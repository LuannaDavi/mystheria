// ============================================================
// clear_starter_junk.js  --  v12 (baseado na v11)
// v12: o Amuleto Enigmatico (item inicial do Enigmatic Legacy) NAO e apagado: o script o
// guarda (com cor e inscricao) antes de cada limpeza e devolve no fim. O Anel das Sete
// Maldicoes continua sendo apagado. NAO TESTADO NO JOGO; log '[clear_starter] amuleto'.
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

let LIVRO_ID = 'patchouli:manual_sobrevivencia'
let PASSOS_TOTAIS = 15
let INTERVALO_MS = 1000
let ESTADO = { fila: [] }
// Jogador com mais que isso de tempo de jogo (em ticks; 2400 = 2 min) ja jogou
// neste mundo antes do script existir -> NUNCA limpa. O processo todo dura 15 s
// (300 ticks), entao 2400 cobre com folga quem sai e volta durante a janela.
let LIMITE_JA_JOGOU_TICKS = 2400
let CHAVE_ANTIGA_MUNDO = 'pack_setup_done'   // marcador unico do mundo usado pelas versoes antigas


let AMULETO_ID = 'enigmaticlegacy:enigmatic_amulet'
// Procura o amuleto no inventario do jogador; guarda uma copia (com NBT) em 'e.amuleto' na 1a vez.
function guardarAmuleto(e) {
    if (e.amuleto) return
    try {
        let inv = e.player.getInventory()
        for (let i = 0; i < inv.getContainerSize(); i++) {
            let st = inv.getItem(i)
            if (!st.isEmpty() && String(st.id) === AMULETO_ID) {
                e.amuleto = st.copy()
                console.info('[clear_starter] amuleto guardado de ' + e.nome + ' (slot ' + i + ')')
                return
            }
        }
    } catch (err) {
        console.error('[clear_starter] erro ao guardar amuleto: ' + err)
    }
}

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

        let guardado = { nome: String(player.username), player: player, amuleto: null }
        guardarAmuleto(guardado)
        player.getInventory().clearContent()

        for (let e of ESTADO.fila) {
            if (e.nome === String(player.username)) {
                e.player = player                       // usa o objeto novo
                if (!e.amuleto && guardado.amuleto) e.amuleto = guardado.amuleto
                e.proximo = Date.now() + INTERVALO_MS
                console.info('[clear_starter] reentrou na janela; fila atualizada')
                return
            }
        }
        ESTADO.fila.push({ nome: String(player.username), player: player, passos: 0, proximo: Date.now() + INTERVALO_MS, amuleto: guardado.amuleto })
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
            guardarAmuleto(e)
            e.player.getInventory().clearContent()
            e.passos++
            e.proximo = agora + INTERVALO_MS
            console.info('[clear_starter] ' + e.nome + ' passo ' + e.passos + '/' + PASSOS_TOTAIS)
            if (e.passos >= PASSOS_TOTAIS) {
                e.player.give(Item.of('patchouli:guide_book', { 'patchouli:book': LIVRO_ID }))
                e.player.give(Item.of('bookofdragons:book_of_dragons'))
                if (e.amuleto) {
                    e.player.give(e.amuleto)
                    console.info('[clear_starter] amuleto devolvido a ' + e.nome)
                } else {
                    console.info('[clear_starter] amuleto NAO encontrado para ' + e.nome + ' (nada devolvido)')
                }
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
