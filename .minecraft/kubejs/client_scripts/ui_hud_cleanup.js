// KubeJS - Limpeza e organização de HUD/UI
// Arquivo: kubejs/client_scripts/ui_hud_cleanup.js
// Minecraft Forge 1.20.1

// ============================================================
// ATENÇÃO: A maioria dos conflitos de UI NÃO pode ser resolvida
// via KubeJS sozinho — precisa ser feito nos arquivos de config
// de cada mod. Este arquivo cobre o que o KubeJS pode controlar.
// ============================================================

// ============================================================
// 1. HUD DE CURIOS / STATUS EFFECTS
//    Reposiciona elementos que o KubeJS pode mover
// ============================================================

ClientEvents.tick(event => {
    // Exemplo: esconder elementos específicos se estiver num menu
    // Use este espaço para lógica de HUD condicional
})

// ============================================================
// 2. MODIFICAÇÃO DE TOOLTIP
//    Limpa tooltips poluídos com muita informação
// ============================================================

ItemEvents.tooltip(event => {

    // Remove tooltips desnecessários de mods específicos
    // para manter a interface limpa

    // Oculta a linha "Tier: X" de alguns mods se já exibida em outro lugar
    // event.remove(/Tier: /, true) // descomente se necessário

    // Adiciona separador visual entre blocos de tooltip de mods diferentes
    // event.addAdvanced('kubejs:separator', (item, advanced, text) => {
    //     if (advanced) text.add(Component.empty())
    // })

    // Controla quais mods exibem durabilidade extra
    const HIDE_DURABILITY_MODS = [
        // adicione IDs de itens que não precisam mostrar durabilidade extra
    ]

    // Remove tooltips de crafting do EMI em tooltips de campo
    // (já controlável no config do EMI: emi-1.20.1+forge.json)
})

// ============================================================
// 3. QUEST HUD - FTB Quests
//    Controla quando o painel de quests aparece
// ============================================================

// FTB Quests tem hotkey própria (tecla 'L' por padrão)
// Para mudar comportamento, edite:
// config/ftbquests-client.toml
//   show_chapter_when_completing = false
//   lock_menu_chapter = true

// ============================================================
// 4. REMOVER ITENS DO MENU CRIATIVO / EMI
//    Útil para tirar itens de mods de suporte/dependência
//    que poluem a lista de criativo
// ============================================================

ItemEvents.groupIconChanged(event => {
    // Reorganiza grupos criativos - requer KubeJS 6+
})

// Remove grupos de criativo de mods de biblioteca (sem conteúdo útil)
StartupEvents.registry('minecraft:creative_mode_tab', event => {
    // Esconde abas de mods que são apenas dependências técnicas
    // Isso precisa ser feito no arquivo startup_scripts
})

