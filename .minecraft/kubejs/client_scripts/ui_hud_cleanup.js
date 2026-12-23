// ui_hud_cleanup.js  (v2: 22/12/2026)
// A versao anterior so tinha handlers vazios (ClientEvents.tick e ItemEvents.tooltip sem corpo,
// que rodavam todo tick / toda dica) e dois blocos que dao erro no log
// (ItemEvents.groupIconChanged e StartupEvents.registry dentro de client_scripts).
// Foram retirados. Os conflitos de HUD se resolvem nos configs de cada mod, como o proprio
// arquivo antigo dizia. Este arquivo fica como lembrete; pode ser apagado sem efeito.
console.info('[ui_hud_cleanup] sem handlers (nada a fazer)')
