// ============================================================
// jei_manual_book.js  --  kubejs/client_scripts/
// Faz o livro "Mystheria - Manual do Aventureiro" aparecer no JEI.
// Problema: o JEI nao lista nenhum patchouli:guide_book (nem com @patchouli).
// APIs conferidas no jar kubejs-forge-2001.6.5-build.26:
//   JEIEvents.subtypes -> event.useNBT(Ingredient)      (JEISubtypesEventJS)
//   JEIEvents.addItems -> event.add(Object)             (AddJEIEventJS)
// Ambos rodam no CLIENT (JEIPlugin posta com ScriptType.CLIENT).
// NAO TESTADO em jogo. Ver [jei_manual_book] no logs/kubejs/client.log.
// ============================================================

const LIVRO_ID = 'patchouli:manual_sobrevivencia'

// Sem o JEI instalado (perfil "PC batata" ou extra desmarcado) este script nao faz nada.
if (typeof JEIEvents !== 'undefined') {

// 1) Faz o JEI diferenciar os guide_book pelo NBT (cada livro e um item distinto).
JEIEvents.subtypes(event => {
    event.useNBT('patchouli:guide_book')
    console.info('[jei_manual_book] subtype por NBT registrado para patchouli:guide_book')
})

// 2) Garante que o nosso livro esteja na lista do JEI.
JEIEvents.addItems(event => {
    event.add(Item.of('patchouli:guide_book', { 'patchouli:book': LIVRO_ID }))
    console.info('[jei_manual_book] livro ' + LIVRO_ID + ' enviado ao JEI')
})

}
