// ============================================================
// dump_redundancias.js  --  DIAGNOSTICO TEMPORARIO  (kubejs/server_scripts/)
// Levanta, dentro do jogo, o que pode estar repetido no pack:
//   [redund_tag]   tags forge:* (minerios, lingotes, gemas, pos...) com itens de 2+ mods
//   [redund_item]  armas, ferramentas e armaduras com dano/velocidade/durabilidade/defesa
//   [redund_struct] ids de estruturas e [redund_set] conjuntos (espacamento)
// COMO USAR: coloque em kubejs/server_scripts/, abra UM mundo (qualquer) e espere carregar.
// Depois mande o arquivo logs/kubejs/server.log (so as linhas [redund_*] importam).
// Depois APAGUE este arquivo. Nao altera nada no jogo.
// APIs conferidas no jar kubejs-forge-2001.6.5-build.26: ServerEvents.loaded (ServerEventJS.server),
// console.info, Java.loadClass (net.minecraft e net.minecraftforge liberados no ClassFilter).
// As partes que usam a API do Forge/Minecraft estao em try/catch: se alguma falhar, o log
// mostra [redund_erro] e as outras partes continuam.
// ============================================================

ServerEvents.loaded(event => {
    const FR = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
    const nsOf = id => String(id).split(':')[0]

    // ---------- A) tags forge:* com itens de varios mods ----------
    try {
        let total = 0, dup = 0
        FR.ITEMS.tags().forEach(tag => {
            let tid = String(tag.getKey().location())
            if (tid.indexOf('forge:') !== 0 && tid.indexOf('c:') !== 0) return
            total++
            let ids = []
            tag.forEach(item => { ids.push(String(FR.ITEMS.getKey(item))) })
            let ns = {}
            ids.forEach(i => { ns[nsOf(i)] = true })
            if (Object.keys(ns).length >= 2) {
                dup++
                console.info('[redund_tag] ' + tid + ' => ' + ids.join(', '))
            }
        })
        console.info('[redund_tag] resumo: ' + total + ' tags forge/c, ' + dup + ' com 2+ mods')
    } catch (e) { console.info('[redund_erro] tags: ' + e) }

    // ---------- B) armas, ferramentas e armaduras ----------
    try {
        const SwordItem = Java.loadClass('net.minecraft.world.item.SwordItem')
        const DiggerItem = Java.loadClass('net.minecraft.world.item.DiggerItem')
        const ArmorItem = Java.loadClass('net.minecraft.world.item.ArmorItem')
        const MAINHAND = Java.loadClass('net.minecraft.world.entity.EquipmentSlot').MAINHAND
        let n = 0
        FR.ITEMS.forEach(item => {
            let id = String(FR.ITEMS.getKey(item))
            let tipo = null
            if (item instanceof SwordItem) tipo = 'espada'
            else if (item instanceof DiggerItem) tipo = 'ferramenta'
            else if (item instanceof ArmorItem) tipo = 'armadura'
            if (!tipo) return
            let dano = '', vel = ''
            if (tipo !== 'armadura') {
                item.getDefaultInstance().getAttributeModifiers(MAINHAND).entries().forEach(en => {
                    let a = String(FR.ATTRIBUTES.getKey(en.getKey()))
                    if (a === 'minecraft:generic.attack_damage') dano = String(en.getValue().getAmount())
                    if (a === 'minecraft:generic.attack_speed') vel = String(en.getValue().getAmount())
                })
            }
            let extra = tipo === 'armadura' ? ('slot=' + item.getEquipmentSlot() + ' def=' + item.getDefense() + ' tough=' + item.getToughness()) : ''
            n++
            console.info('[redund_item] ' + tipo + ' | ' + id + ' | dano=' + dano + ' | vel=' + vel + ' | dur=' + item.getMaxDamage() + ' ' + extra)
        })
        console.info('[redund_item] total: ' + n)
    } catch (e) { console.info('[redund_erro] itens: ' + e) }

    // ---------- C) estruturas e conjuntos de estruturas ----------
    try {
        const RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
        const RK = Java.loadClass('net.minecraft.resources.ResourceKey')
        const access = event.server.registryAccess()
        let regS = access.registryOrThrow(RK.createRegistryKey(new RL('worldgen/structure')))
        let c = 0
        regS.keySet().forEach(k => { c++; console.info('[redund_struct] ' + k) })
        console.info('[redund_struct] total: ' + c)
        try {
            const RandomSpread = Java.loadClass('net.minecraft.world.level.levelgen.structure.placement.RandomSpreadStructurePlacement')
            let regSet = access.registryOrThrow(RK.createRegistryKey(new RL('worldgen/structure_set')))
            regSet.entrySet().forEach(en => {
                let set = en.getValue()
                let membros = []
                set.structures().forEach(sel => {
                    let ok = sel.structure().unwrapKey()
                    membros.push(ok.isPresent() ? String(ok.get().location()) : '?')
                })
                let p = set.placement()
                let det = (p instanceof RandomSpread) ? ('spacing=' + p.spacing() + ' separation=' + p.separation()) : 'outro-tipo'
                console.info('[redund_set] ' + en.getKey().location() + ' | ' + det + ' | ' + membros.join(', '))
            })
        } catch (e2) { console.info('[redund_erro] conjuntos: ' + e2) }
    } catch (e) { console.info('[redund_erro] estruturas: ' + e) }

    console.info('[redund] FIM')
})
