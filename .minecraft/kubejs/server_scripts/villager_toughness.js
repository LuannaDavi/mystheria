// ============================================================
// villager_toughness.js   (NOVO, 23/12/2026, NAO TESTADO no jogo)
// Aldeoes adultos nascem com mais vida e uma defesa pequena, para sobreviver
// ate os guardas e golems chegarem. Nao remove nada e nao muda trocas.
//
//  - Vida maxima: 40 (vanilla: 20)  -> ajuste em VILLAGER_MAX_HEALTH
//  - Armadura: +4 (equivale a ~16% menos dano) -> ajuste em VILLAGER_ARMOR (0 desliga)
//  - Cada aldeao e ajustado UMA vez (marca 'mysth_villager_buff'); os que ja existem
//    recebem o ajuste na primeira recarga. Bebes tambem, ja que o ajuste e na entidade.
//  - Vale para minecraft:villager e minecraft:wandering_trader.
// Se o log mostrar "[villager_toughness] falhou", mande a linha: a API do KubeJS desta versao difere.
// ============================================================

const VILLAGER_MAX_HEALTH = 40
const VILLAGER_ARMOR = 4
let mysVillagerErro = false
let mysVillagerCount = 0

EntityEvents.spawned(event => {
    const e = event.entity
    const t = String(e.type)
    if (t !== 'minecraft:villager' && t !== 'minecraft:wandering_trader') return
    const pd = e.persistentData
    if (pd.getBoolean('mysth_villager_buff')) return
    pd.putBoolean('mysth_villager_buff', true)
    try {
        e.setMaxHealth(VILLAGER_MAX_HEALTH)
        e.setHealth(VILLAGER_MAX_HEALTH)
        if (VILLAGER_ARMOR > 0) e.modifyAttribute('minecraft:generic.armor', 'mysth_villager_armor', VILLAGER_ARMOR, 'addition')
        mysVillagerCount++
        if (mysVillagerCount === 1 || mysVillagerCount % 200 === 0) console.info('[villager_toughness] aldeoes ajustados: ' + mysVillagerCount)
    } catch (err) {
        if (!mysVillagerErro) { mysVillagerErro = true; console.error('[villager_toughness] falhou: ' + err) }
    }
})
