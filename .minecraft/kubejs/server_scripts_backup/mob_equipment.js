// ============================================================
// DODONA - Mob Equipment   (v2: corrigido em 22/12/2026, NAO TESTADO no jogo)
// Mobs comuns com chance de nascer com armas de outros mods
//
// v2:
//  1) EntityEvents.spawned dispara tambem quando a entidade e RECARREGADA do disco
//     (chunk que volta a carregar). Antes o equipamento era sorteado de novo a cada
//     recarga e podia apagar o que o mob ja tinha. Agora cada mob e sorteado UMA vez
//     (marca 'mysth_equip_mob' no persistentData). Mobs que ja existem no mundo serao
//     sorteados mais uma vez, na primeira recarga depois desta atualizacao.
//  2) Sai cedo (sem sorteio) para tudo que nao e criatura viva ou nao e de um tipo tratado
//     aqui: itens, flechas, orbes de XP, borboletas, etc.
//  3) Goblins e monstros lendarios: o sorteio da arma reaproveitava o mesmo numero que
//     decidiu SE ganham arma, entao so as primeiras armas da lista saiam. Agora usa um
//     segundo sorteio. As chances de ganhar arma continuam as mesmas.
// ============================================================

const MYS_EQ_EXACT = [
  'minecraft:zombie', 'minecraft:zombie_villager', 'minecraft:skeleton', 'minecraft:wither_skeleton',
  'minecraft:piglin', 'minecraft:piglin_brute', 'minecraft:vindicator', 'minecraft:pillager'
]
const MYS_EQ_NAMESPACES = [
  'goblins_tyranny:', 'born_in_chaos_v1:', 'savage_and_ravage:', 'legendarymonsters:', 'graveyard:', 'aether:'
]
function mysEqHandled(type) {
  if (MYS_EQ_EXACT.indexOf(type) >= 0) return true
  for (let i = 0; i < MYS_EQ_NAMESPACES.length; i++) if (type.startsWith(MYS_EQ_NAMESPACES[i])) return true
  return false
}
function mysEqIsLiving(entity) {
  try { return !!entity.isLiving() } catch (e) { return true }
}

EntityEvents.spawned(event => {
  const entity = event.entity;
  const type = String(entity.type);
  if (!mysEqHandled(type)) return;
  if (!mysEqIsLiving(entity)) return;
  const pd = entity.persistentData;
  if (pd.getBoolean('mysth_equip_mob')) return;
  pd.putBoolean('mysth_equip_mob', true);
  const random = Math.random();

  // === ZUMBIS ===
  if (type === 'minecraft:zombie' || type === 'minecraft:zombie_villager') {
    if (random < 0.05) {
      entity.mainHandItem = Item.of('fantasy_weapons:cursed_blade');
    } else if (random < 0.10) {
      entity.mainHandItem = Item.of('born_in_chaos_v1:darkened_sword');
    } else if (random < 0.15) {
      entity.mainHandItem = Item.of('minecraft:iron_sword');
    } else if (random < 0.18) {
      entity.mainHandItem = Item.of('simple_weapons:iron_dagger');
    }

    if (random > 0.92) {
      entity.setFeetArmorItem(Item.of('born_in_chaos_v1:cursed_boots'));
    }
  }

  // === ESQUELETOS ===
  if (type === 'minecraft:skeleton') {
    if (random < 0.15) {
      entity.mainHandItem = Item.of('l2archery:longbow');
    } else if (random < 0.30) {
      entity.mainHandItem = Item.of('l2archery:shortbow');
    }

    if (random > 0.90) {
      entity.offHandItem = Item.of('l2archery:poison_arrow', 8);
    } else if (random > 0.80) {
      entity.offHandItem = Item.of('l2archery:explosive_arrow', 4);
    }
  }

  // === WITHER SKELETONS ===
  if (type === 'minecraft:wither_skeleton') {
    if (random < 0.20) {
      entity.mainHandItem = Item.of('fantasy_weapons:blazing_sword');
    } else if (random < 0.35) {
      entity.mainHandItem = Item.of('irons_spellbooks:fire_staff');
    }
  }

  // === PIGLINS ===
  if (type === 'minecraft:piglin' || type === 'minecraft:piglin_brute') {
    if (random < 0.15) {
      entity.mainHandItem = Item.of('fantasy_weapons:blazing_sword');
    } else if (random < 0.25) {
      entity.mainHandItem = Item.of('simple_weapons:golden_spear');
    }
  }

  // === GOBLINS TYRANNY ===
  if (type.startsWith('goblins_tyranny:')) {
    const goblinWeapons = [
      'minecraft:stone_sword',
      'minecraft:wooden_axe',
      'l2archery:shortbow',
      'simple_weapons:wooden_dagger',
      'simple_weapons:stone_spear'
    ];
    if (random < 0.50) {
      entity.mainHandItem = Item.of(
        goblinWeapons[Math.floor(Math.random() * goblinWeapons.length)]
      );
    }
  }

  // === BORN IN CHAOS ===
  // ignora projeteis (ex.: born_in_chaos_v1:pumpkin_staff_projectile), que nao tem mainHandItem
  if (type.startsWith('born_in_chaos_v1:') && !type.includes('projectile')) {
    if (random < 0.12) {
      entity.mainHandItem = Item.of('knightquest:bone_sword');
    } else if (random < 0.20) {
      entity.mainHandItem = Item.of('simple_weapons:bone_dagger');
    }
  }

  // === ILLAGERS (Pillagers, Vindicators, Evokers) ===
  if (type === 'minecraft:vindicator') {
    if (random < 0.20) {
      entity.mainHandItem = Item.of('fantasy_weapons:battle_axe');
    } else if (random < 0.35) {
      entity.mainHandItem = Item.of('simple_weapons:iron_halberd');
    }
  }

  if (type === 'minecraft:pillager') {
    if (random < 0.20) {
      entity.mainHandItem = Item.of('l2archery:longbow');
    }
  }

  // === MOBS DO SAVAGE AND RAVAGE ===
  if (type.startsWith('savage_and_ravage:')) {
    if (random < 0.15) {
      entity.mainHandItem = Item.of('fantasy_weapons:bloodmoon_sword');
    }
  }

  // === LEGENDARY MONSTERS - versoes epicas ===
  if (type.startsWith('legendarymonsters:')) {
    const epicWeapons = [
      'fantasy_weapons:bloodmoon_sword',
      'knightquest:dragon_sword',
      'irons_spellbooks:arcane_staff',
      'simple_weapons:diamond_halberd'
    ];
    if (random < 0.40) {
      entity.mainHandItem = Item.of(
        epicWeapons[Math.floor(Math.random() * epicWeapons.length)]
      );
    }
    // Legendary monsters tem chance de armadura
    if (random > 0.70) {
      entity.setChestArmorItem(Item.of('minecraft:iron_chestplate'));
    }
    if (random > 0.80) {
      entity.setHeadArmorItem(Item.of('minecraft:iron_helmet'));
    }
  }

  // === MOBS DO GRAVEYARD ===
  if (type.startsWith('graveyard:')) {
    if (random < 0.15) {
      entity.mainHandItem = Item.of('born_in_chaos_v1:darkened_sword');
    } else if (random < 0.25) {
      entity.mainHandItem = Item.of('irons_spellbooks:bone_staff');
    }
  }

  // === MOBS DO AETHER ===
  if (type.startsWith('aether:')) {
    if (random < 0.15) {
      entity.mainHandItem = Item.of('fantasy_weapons:celestial_blade');
    }
  }
});