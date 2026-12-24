// ============================================================
// dump_itens_sem_uso.js  --  DIAGNOSTICO TEMPORARIO (kubejs/server_scripts/)   NAO TESTADO
// Lista itens de mods que NAO entram como ingrediente em NENHUMA receita (candidatos a "item inutil",
// como o coco). Tambem lista itens com nome parecido de mods diferentes (ex.: coconut_slice).
// COMO USAR: coloque em server_scripts, abra UM mundo, espere carregar, mande logs/kubejs/server.log
// (so as linhas [sem_uso] e [parecido] importam). Depois APAGUE este arquivo. Nao altera nada.
// Usa so a API do Minecraft/Forge (RecipeManager.getRecipes, Ingredient.getItems, ForgeRegistries),
// tudo em try/catch: se falhar, aparece [sem_uso_erro].
// Limite: nao enxerga uso fora de receitas (loot, troca de villager, alimentar animal, combustivel).
// ============================================================

ServerEvents.loaded(event => {
    try {
        const $FR = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
        const usados = {}
        event.server.getRecipeManager().getRecipes().forEach(r => {
            try {
                r.getIngredients().forEach(ing => {
                    ing.getItems().forEach(st => { usados[String($FR.ITEMS.getKey(st.getItem()))] = true })
                })
            } catch (e) {}
        })
        const IGNORAR = { minecraft: 1 }
        let n = 0
        const porNome = {}
        $FR.ITEMS.getEntries().forEach(en => {
            let id = String(en.getKey().location())
            let ns = id.split(':')[0], nome = id.split(':')[1]
            if (IGNORAR[ns]) return
            let item = en.getValue()
            ;(porNome[nome] = porNome[nome] || []).push(id)
            if (usados[id]) return
            let tipo = []
            try { if (item.isEdible()) tipo.push('comida') } catch (e) {}
            try { if (item.getMaxDamage() > 0) tipo.push('ferramenta/armadura') } catch (e) {}
            try { if (String(item.getClass().getSimpleName()).indexOf('Spawn') >= 0) tipo.push('ovo') } catch (e) {}
            try { if (String(item.getClass().getSimpleName()).indexOf('Block') >= 0) tipo.push('bloco') } catch (e) {}
            console.info('[sem_uso] ' + id + ' ' + tipo.join(','))
            n++
        })
        console.info('[sem_uso] total ' + n)
        Object.keys(porNome).forEach(nome => {
            if (porNome[nome].length > 1) console.info('[parecido] ' + nome + ' => ' + porNome[nome].join(' | '))
        })
    } catch (e) {
        console.info('[sem_uso_erro] ' + e)
    }
})
