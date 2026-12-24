// ============================================================
// receitas_coerencia.js  (kubejs/server_scripts/)   -- NAO TESTADO NO JOGO
// Receitas que CONECTAM itens do pack (so adiciona, nao remove nem troca nada).
// Cada receita so e criada se os itens existirem; se um id estiver errado, o log mostra
// [coerencia] pulou ... e o resto continua.
// ATENCAO: os ids abaixo vem do que eu conheco do Ecologics e do Brazilian Delight, NAO li os jars
// (os jars do repo sao ponteiros LFS). Confira em jogo com F3+H ou no EMI antes de confiar.
// ============================================================

ServerEvents.recipes(event => {
    const existe = id => {
        try { return Item.exists(id) } catch (e) { return true }   // se Item.exists nao existir, tenta mesmo assim
    }
    const add = (nome, resultado, qtd, ingredientes) => {
        for (let i of ingredientes.concat([resultado])) {
            if (!existe(i.charAt(0) === '#' ? 'minecraft:stick' : i)) {
                console.info('[coerencia] pulou ' + nome + ': item inexistente ' + i)
                return
            }
        }
        event.shapeless(Item.of(resultado, qtd), ingredientes).id('kubejs:coerencia/' + nome)
        console.info('[coerencia] ok ' + nome)
    }

    // 1) Coco do Ecologics -> 2 pedacos (o mesmo que o coco que cai da arvore ja da)
    add('coco_em_pedacos', 'ecologics:coconut_slice', 2, ['ecologics:coconut'])

    // 2) Pedaco de coco do Ecologics <-> pedaco de coco do Brazilian Delight (1 por 1, nos dois sentidos)
    add('coco_eco_para_brasil', 'braziliandelight:coconut_slice', 1, ['ecologics:coconut_slice'])
    add('coco_brasil_para_eco', 'ecologics:coconut_slice', 1, ['braziliandelight:coconut_slice'])
})
