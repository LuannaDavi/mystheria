// Anel das Sete Maldicoes como item raro: 3% por bau.
// NAO TESTADO NO JOGO.
LootJS.modifiers(event => {
    event.addLootTableModifier([
        "minecraft:chests/ancient_city",
        "minecraft:chests/stronghold_library",
        "minecraft:chests/bastion_treasure"
    ])
        .randomChance(0.03)
        .addLoot("enigmaticlegacy:cursed_ring");
});
