// silenciar_avisos.js
// Desliga no chat os avisos "X alcançou o progresso [..]" (os mods dão várias
// conquistas ao entrar no mundo). As conquistas continuam sendo ganhas normalmente.
// Usa o mesmo método do infection_gamerule_off.js.

ServerEvents.loaded(event => {
    event.server.getCommands().performPrefixedCommand(
        event.server.createCommandSourceStack(),
        "gamerule announceAdvancements false"
    );
});
