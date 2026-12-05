// kubejs/server_scripts/mob_spawn_reduction.js  (v2 - corrigido)
// Reduz spawns NATURAIS de mobs hostis. Usa EntityEvents.checkSpawn, que só dispara
// quando o jogo está decidindo um spawn (natural, spawner...), e NÃO quando um mob
// é carregado do disco, invocado em altar, chefe, ovo de spawn ou comando.
// (A versão anterior usava EntityEvents.spawned, que roda a cada entidade carregada
//  e apagava mobs/chefes sem nenhuma checagem de motivo de spawn.)

const HOSTILE_SPAWN_CANCEL_CHANCE = 0.45
const REDUCED_SPAWN_TYPES = ['NATURAL']           // tipos de spawn afetados
const SPAWN_WHITELIST = [
  'minecraft:wither', 'minecraft:ender_dragon',
  'goblintraders:goblin_trader', 'goblintraders:goblin', 'goblintraders:trader'
]

function mysEntityId(e) {
  let t = String(e.type)
  if (t.startsWith('entity.')) {                  // descriptionId -> id
    let p = t.substring(7), i = p.indexOf('.')
    return p.substring(0, i) + ':' + p.substring(i + 1)
  }
  return t
}
function mysCategory(e) {
  try { return String(e.getType().getCategory()).toLowerCase() } catch (x) {}
  try { return String(e.type.category).toLowerCase() } catch (x) {}
  return ''
}

let mysCatWarned = false
EntityEvents.checkSpawn(event => {
  if (!REDUCED_SPAWN_TYPES.includes(String(event.type).toUpperCase())) return
  const id = mysEntityId(event.entity)
  if (SPAWN_WHITELIST.includes(id)) return
  if (id.startsWith('lycanitesmobs:')) return    // tratado em lycanites_spawn_control.js
  const cat = mysCategory(event.entity)
  if (cat === '') {
    if (!mysCatWarned) { mysCatWarned = true; console.warn('[Mysthéria] mob_spawn_reduction: não consegui ler a categoria do mob; nada será cancelado.') }
    return
  }
  if (!cat.includes('monster')) return
  if (Math.random() < HOSTILE_SPAWN_CANCEL_CHANCE) event.cancel()
})
