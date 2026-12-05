// kubejs/server_scripts/lycanites_spawn_control.js
// Reduz o spawn natural dos mobs do Lycanites Mobs (namespace lycanitesmobs).
// Ajuste LYCANITES_CANCEL_CHANCE: 0.75 = cerca de 1 em cada 4 spawns passa.
const LYCANITES_CANCEL_CHANCE = 0.75
const LYCANITES_AFFECTED_TYPES = ['NATURAL']      // veja o log (DIAGNOSTICO) se nada mudar
const LYCANITES_ONLY_HOSTILE = true               // só corta mobs da categoria monster
const LYCANITES_DIAGNOSTICO = true                // loga os 25 primeiros spawns vistos

function lycId(e) {
  let t = String(e.type)
  if (t.startsWith('entity.')) { let p = t.substring(7), i = p.indexOf('.'); return p.substring(0, i) + ':' + p.substring(i + 1) }
  return t
}
function lycCategory(e) {
  try { return String(e.getType().getCategory()).toLowerCase() } catch (x) {}
  try { return String(e.type.category).toLowerCase() } catch (x) {}
  return ''
}

let lycSeen = 0, lycCut = 0, lycKept = 0
EntityEvents.checkSpawn(event => {
  const id = lycId(event.entity)
  if (!id.startsWith('lycanitesmobs:')) return
  const st = String(event.type).toUpperCase()
  if (LYCANITES_DIAGNOSTICO && lycSeen < 25) {
    lycSeen++
    console.info('[Mysthéria/Lycanites] checkSpawn tipo=' + st + ' mob=' + id + ' categoria=' + lycCategory(event.entity))
  }
  if (!LYCANITES_AFFECTED_TYPES.includes(st)) return
  if (LYCANITES_ONLY_HOSTILE) {
    const cat = lycCategory(event.entity)
    if (cat !== '' && !cat.includes('monster')) return
  }
  if (Math.random() < LYCANITES_CANCEL_CHANCE) { lycCut++; event.cancel() } else { lycKept++ }
  if ((lycCut + lycKept) % 200 === 0) console.info('[Mysthéria/Lycanites] cortados=' + lycCut + ' mantidos=' + lycKept)
})
