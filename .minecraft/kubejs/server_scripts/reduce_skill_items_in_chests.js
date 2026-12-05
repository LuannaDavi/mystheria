// ============================================================
// reduce_skill_items_in_chests.js
// Reduz a frequencia dos itens do Improvable Skills em baus.
//
// O mod injeta o "Parchment Fragment" em toda loot table cujo
// nome contem "chests/" (visto na decompilacao de LootTableLoader
// do ImprovableSkills-1.20.1-20.1.13.jar). Em estruturas com muitos
// baus (ex.: Infectious) isso enche o inventario de fragmentos.
//
// API confirmada via decompilacao do lootjs-forge-1.20.1-2.13.1.jar:
//   - LootModificationEventJS.addLootTableModifier(ResourceLocationFilter...)
//     (aceita regex JS, via UtilsJS.parseRegex)
//   - randomChance(float)   -> condicao: o modificador roda so com essa chance
//   - removeLoot(ItemFilter)
//
// IDs de item confirmados no lang do jar:
//   improvableskills:parchment_fragment, scroll_normal,
//   scroll_ability, scroll_special (scroll_creative NAO e tocado)
//
// COMO AJUSTAR: mude os dois numeros abaixo.
//   0.70 = em 70% dos baus o item e removido (sobra ~30%).
//   0.90 = sobra ~10%.   0.00 = nao remove nada.
// ============================================================

const REMOVE_FRAGMENT_CHANCE = 0.70
const REMOVE_PAGES_CHANCE = 0.70

LootJS.modifiers(event => {

    event.addLootTableModifier(/.*chests\/.*/)
        .randomChance(REMOVE_FRAGMENT_CHANCE)
        .removeLoot('improvableskills:parchment_fragment')

    event.addLootTableModifier(/.*chests\/.*/)
        .randomChance(REMOVE_PAGES_CHANCE)
        .removeLoot('improvableskills:scroll_normal')
        .removeLoot('improvableskills:scroll_ability')
        .removeLoot('improvableskills:scroll_special')

})
