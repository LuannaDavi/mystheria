// ============================================================
// ambient_spawn_reduction.js  --  v1
// MOTIVO (spark, thread do servidor): o mod 'butterflies' gasta ~7,5% do tempo do
// servidor e o 'bugs_aplenty' ~3,4%, em metodos de IA como ButterflyRestGoal.canUse,
// ButterflyLandOnBlockGoal.isValidTarget e MoveToBlockGoal.findNearestBlock.
// Menos borboletas/insetos vivos = menos IA rodando todo tick.
// O QUE FAZ: cancela uma parte dos spawns NATURAIS de entidades desses mods.
// Usa o mesmo mecanismo do mob_spawn_reduction.js (EntityEvents.checkSpawn), entao NAO
// afeta mob carregado do disco, ovo de spawn, comando ou captura com rede.
// Filtra pelo PREFIXO do id ('butterflies:', 'bugs_aplenty:'), sem depender de ids
// de especies. NAO TESTADO no jogo: confirme no log a linha [ambient_spawn].
// Para ajustar: mude CANCEL_CHANCE (0 = nada, 1 = nenhum spawn natural).
// ============================================================

const AMB_PREFIXES = ['butterflies:', 'bugs_aplenty:']
const AMB_CANCEL_CHANCE = 0.6
let ambCut = 0, ambKept = 0

function ambEntityId(e) {
  let t = String(e.type)
  if (t.startsWith('entity.')) {
    let p = t.substring(7), i = p.indexOf('.')
    return p.substring(0, i) + ':' + p.substring(i + 1)
  }
  return t
}

EntityEvents.checkSpawn(event => {
  // IMPORTANTE: event.cancel() funciona lancando uma excecao interna (EventExit) para sair do handler.
  // Por isso o cancel fica FORA do try/catch; se ficar dentro, o catch engole a excecao e o spawn NAO e cancelado.
  let cortar = false
  try {
    if (String(event.type).toUpperCase() !== 'NATURAL') return
    let ambId = ambEntityId(event.entity)
    if (!AMB_PREFIXES.some(p => ambId.startsWith(p))) return
    if (Math.random() < AMB_CANCEL_CHANCE) { ambCut++; cortar = true } else { ambKept++ }
    if ((ambCut + ambKept) % 200 === 0) console.info('[ambient_spawn] cortados=' + ambCut + ' mantidos=' + ambKept)
  } catch (e) {
    console.error('[ambient_spawn] ERRO: ' + e)
  }
  if (cortar) event.cancel()
})
