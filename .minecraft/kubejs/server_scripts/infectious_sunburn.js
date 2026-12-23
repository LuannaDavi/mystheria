// ============================================================
// infectious_sunburn.js   (v2: 22/12/2026, NAO TESTADO no jogo)
// Zumbis do Infectious pegam fogo de dia, ao ceu aberto, fora da agua/chuva.
//
// v1 varria TODAS as entidades de TODAS as dimensoes 1x por segundo
// (getAllEntities + callback JS por entidade). v2 faz a mesma regra, mas guarda
// so os zumbis do Infectious numa lista quando eles entram no mundo e checa
// apenas essa lista 1x por segundo. Regra e resultado iguais; custo proporcional
// ao numero de zumbis, nao ao de entidades do mundo.
//
// Como conferir: logs/kubejs/server.log mostra "[sunburn] zumbis acompanhados: N"
// a cada 60 s quando N > 0.
// ============================================================

const SUN_ZOMBIES = new Map()      // uuid -> entidade
let sunTick = 0

EntityEvents.spawned(event => {
    const e = event.entity
    const t = String(e.type)
    if (!t.startsWith('infectious:') || !t.includes('zombie')) return
    SUN_ZOMBIES.set(String(e.uuid), e)
})

ServerEvents.tick(event => {
    sunTick++
    if (sunTick % 20 !== 0) return          // 1x por segundo, como antes
    if (SUN_ZOMBIES.size === 0) return

    for (const [uuid, e] of SUN_ZOMBIES) {
        let removido = false
        try { removido = e.isRemoved() || !e.isAlive() } catch (err) { removido = true }
        if (removido) { SUN_ZOMBIES.delete(uuid); continue }

        const level = e.level
        if (!level.isDay()) continue
        if (e.isOnFire()) continue
        if (!level.canSeeSky(e.blockPosition())) continue
        if (e.isInWaterOrRain()) continue
        e.setSecondsOnFire(8)
    }

    if (sunTick % 1200 === 0) console.info('[sunburn] zumbis acompanhados: ' + SUN_ZOMBIES.size)
})
