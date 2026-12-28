# Mysthéria — Estruturas do mundo (resumo para quem escreve as missões)

Gerado a partir dos arquivos `structure_set` do KubeJS (`.minecraft/kubejs/data/<mod>/worldgen/structure_set/`), em 28/12/2026. São **227 conjuntos de estruturas** de **38 mods** com espaçamento ajustado pelo pack. Estruturas que não aparecem aqui usam o espaçamento original do próprio mod.

## Como ler

- **Espaçamento / separação:** distância média e mínima entre estruturas do mesmo conjunto, em chunks (1 chunk = 16 blocos). Número maior = mais rara e mais distante.
- **Frequência:** fração de tentativas que de fato geram (1,0 = todas). Fica fora da conta quando for 1,0.
- **Raridade (efetiva):** espaçamento ÷ √frequência. Menos de 36 = Comum; até 62 = Incomum; até 105 = Rara; até 165 = Muito rara; acima disso = Lendária.
- **Zona de exclusão (vilas / super):** distância mínima, em chunks, de vilas e de estruturas grandes do `#mysteria:avoid/…`. O padrão do pack para estruturas novas é **5 chunks de vilas e 3 chunks das grandes**.
- **Tamanho (Minúsculo a Colossal):** a regra do pack também considera o volume da estrutura, mas esse volume não está nos arquivos do KubeJS; mede-se nos jars (veja o documento *Regra de espaçamento de estruturas da Mysthéria*). Aqui entra só o espaçamento.

## Resumo por raridade

| Raridade | Conjuntos |
|---|---|
| Comum | 26 |
| Incomum | 54 |
| Rara | 91 |
| Muito rara | 32 |
| Lendária | 24 |


## `alexscaves` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ferrocave | ferrocave | 6/3 | 1 | Comum | — |

## `apotheosis` (4)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| tower_leaf | tower_leaf | 44/33 | 1 | Incomum | — |
| tower_main | tower_main | 60/45 | 1 | Incomum | — |
| tower_sand | tower_sand | 44/33 | 1 | Incomum | — |
| tower_spruce | tower_spruce | 52/39 | 1 | Incomum | — |

## `ars_nouveau` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| wilden_den_set | hunter_wilden_den, guardian_wilden_den, stalker_wilden_den | 32/9 | 1 | Comum | 5 / 3 |

## `bakery` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bakery | bakery | 80/40 | 1 | Rara | 5 / 3 |

## `biomeswevegone` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| aspen_manors | aspen_manor_1, aspen_manor_2 | 77/35 | 1 | Rara | 6 / 4 |
| prairie_houses | prairie_house, abandoned_prairie_house | 39/18 | 1 | Incomum | 6 / 4 |
| villages | village/forgotten, village/skyris, village/salem (+3) | 25/7 | 1 | Comum | 5 / 5 |

## `block_factorys_bosses` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| dragon_tower | dragon_tower | 130/60 | 1 | Muito rara | 6 / 4 |
| kraken_ship | kraken_ship | 60/28 | 1 | Incomum | 5 / 4 |
| sandworm_nest | sandworm_nest | 70/32 | 1 | Rara | 6 / 3 |
| underworld_arena | underworld_arena | 90/45 | 1 | Rara | 5 / 4 |
| yeti_hideout | yeti_hideout | 46/20 | 1 | Incomum | 6 / 3 |

## `born_in_chaos_v1` (31)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| clown_caravan_plains | clown_caravan_plains | 106/7 | 1 | Muito rara | 5 / 3 |
| clown_caravan_savanna | clown_caravan_savanna | 79/9 | 1 | Rara | 5 / 3 |
| clown_caravan_taiga | clown_caravan_taiga | 70/7 | 1 | Rara | 5 / 3 |
| dark_tower_forest | dark_tower_forest | 66/12 | 1 | Rara | 5 / 3 |
| dark_tower_plain | dark_tower_plain | 75/12 | 1 | Rara | 5 / 3 |
| dark_tower_taiga | dark_tower_taiga | 66/9 | 1 | Rara | 5 / 3 |
| farm | farm | 57/5 | 1 | Incomum | 5 / 3 |
| firewell | firewell | 57/8 | 1 | Incomum | 5 / 3 |
| grave_2003wise | grave_2003wise | 84/9 | 1 | Rara | 5 / 3 |
| grave_2_dling | grave_2_dling | 84/8 | 1 | Rara | 5 / 3 |
| grave_d_4rk_devil_x | grave_d_4rk_devil_x | 53/5 | 1 | Incomum | 5 / 3 |
| grave_darktitan | grave_darktitan | 92/13 | 1 | Rara | 5 / 3 |
| grave_derivas | grave_derivas | 79/9 | 1 | Rara | 5 / 3 |
| grave_euthymia | grave_euthymia | 88/9 | 1 | Rara | 5 / 3 |
| grave_feral | grave_feral | 84/8 | 1 | Rara | 5 / 3 |
| grave_fubuki_banzai | grave_fubuki_banzai | 74/9 | 1 | Rara | 5 / 3 |
| grave_memesus | grave_memesus | 89/10 | 1 | Rara | 5 / 3 |
| grave_mike_and_rory | grave_mike_and_rory | 75/5 | 1 | Rara | 5 / 3 |
| grave_nino_4416 | grave_nino_4416 | 84/8 | 1 | Rara | 5 / 3 |
| grave_orion | grave_orion | 88/11 | 1 | Rara | 5 / 3 |
| grave_petasi | grave_petasi | 79/9 | 1 | Rara | 5 / 3 |
| grave_plug | grave_plug | 88/9 | 1 | Rara | 5 / 3 |
| grave_rotborne | grave_rotborne | 85/6 | 1 | Rara | 5 / 3 |
| grave_somfunambulist | grave_somfunambulist | 88/11 | 1 | Rara | 5 / 3 |
| grave_tem_187 | grave_tem_187 | 101/5 | 1 | Rara | 5 / 3 |
| grave_the_gentleman_frog | grave_the_gentleman_frog | 53/5 | 1 | Incomum | 5 / 3 |
| gravecarrionexe | gravecarrionexe | 88/8 | 1 | Rara | 5 / 3 |
| infernal_pumpkin | infernal_pumpkin | 32/5 | 1 | Comum | 5 / 3 |
| mound_of_hounds | mound_of_hounds | 44/3 | 1 | Incomum | 5 / 3 |
| observation_tower_forest | observation_tower_forest | 110/11 | 1 | Muito rara | 5 / 3 |
| observation_tower_plains | observation_tower_plains | 110/11 | 1 | Muito rara | 5 / 3 |

## `brazil_legends` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| cuca_hut | cuca_hut | 40/20 | 1 | Incomum | 5 / 3 |
| lost_cathedral | lost_cathedral | 80/40 | 1 | Rara | 5 / 3 |
| saci_deposit | saci_deposit | 20/8 | 1 | Comum | 5 / 3 |

## `butchery` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| vindicator_butchers_house | vindicator_butchers_house | 318/317 | 1 | Lendária | 5 / 3 |

## `bygonenether` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bunker | bunker | 70/32 | 1 | Rara | 6 / 3 |
| catacomb | catacomb | 60/28 | 1 | Incomum | 8 / 3 |
| citadel | citadel | 32/14 | 1 | Comum | 4 / 3 |
| piglin_manor | piglin_manor | 48/22 | 1 | Incomum | 6 / 3 |
| portlet | portlet | 100/50 | 1 | Rara | 5 / 3 |

## `cataclysm` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_factory | ancient_factory | 99/62 | 1 | Rara | 5 / 4 |
| ruined_citadel | ruined_citadel | 90/50 | 1 | Rara | 5 / 4 |

## `companions` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| companions_babayaga | companions_babayaga | 35/9 | 1 | Comum | 5 / 3 |
| companions_factory | companions_factory | 70/9 | 1 | Rara | 5 / 3 |
| companions_monkey_temple | companions_monkey_temple | 44/18 | 1 | Incomum | 5 / 3 |
| companions_teddytower | companions_teddytower | 70/26 | 1 | Rara | 5 / 3 |
| companions_tent | companions_tent | 26/4 | 1 | Comum | 5 / 3 |

## `dungeons_arise` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| major_structures | bandit_village, ceryneian_hind, coliseum (+28) | 169/122 | 1 | Lendária | 6 / 4 |
| minor_structures | fishing_hut, wishing_well, jungle_tree_house (+3) | 99/44 | 1 | Rara | 6 / 3 |

## `dungeons_arise_seven_seas` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| minor_structures | unicorn_galleon, pirate_junk, small_yacht (+2) | 90/40 | 1 | Rara | 6 / None |

## `ecologics` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| desert_ruins | desert_ruin | 28/7 | 1 | Comum | 5 / 3 |

## `fdbosses` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| chesed_arena | chesed_arena | 88/44 | 1 | Rara | 5 / 4 |
| geburah_arena | geburah_arena | 110/55 | 1 | Muito rara | 5 / 4 |
| malkuth_arena | malkuth_arena | 130/80 | 1 | Muito rara | 5 / 4 |

## `goblins_tyranny` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| goblins_caravan | goblins_caravan | 26/13 | 1 | Comum | 5 / 5 |
| goblins_spot | goblins_spot | 36/18 | 1 | Incomum | 5 / 5 |
| goblinscamp | goblinscamp | 31/18 | 1 | Comum | 5 / 5 |

## `goodending` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| revamped_swamp_hut | revamped_swamp_hut | 28/7 | 1 | Comum | 5 / 3 |

## `graveyard` (17)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| altar_structure | altar | 84/38 | 1 | Rara | 6 / 3 |
| crypt_structure | crypt | 68/31 | 1 | Rara | 6 / 3 |
| dead_tree_structure | dead_tree | 79/39 | 1 | Rara | 6 / 3 |
| giant_mushroom_structure | giant_mushroom | 96/43 | 1 | Rara | 6 / 3 |
| haunted_house_structure | haunted_house | 56/26 | 1 | Incomum | 6 / 3 |
| large_graveyard_structure | large_graveyard | 70/32 | 1 | Rara | 6 / 4 |
| lich_prison_structure | lich_prison | 338/152 | 1 | Lendária | 6 / 3 |
| medium_graveyard_structure | medium_graveyard | 51/23 | 1 | Incomum | 6 / 3 |
| memorial_tree_structure | memorial_tree | 40/18 | 1 | Incomum | 6 / 3 |
| mushroom_grave_structure | mushroom_grave | 68/46 | 1 | Rara | 6 / 3 |
| ruins_structure | ruins | 45/33 | 1 | Incomum | 6 / 3 |
| small_desert_grave_structure | small_desert_grave | 56/26 | 1 | Incomum | 6 / 3 |
| small_desert_graveyard_structure | small_desert_graveyard | 90/40 | 1 | Rara | 6 / 3 |
| small_grave_structure | small_grave | 33/24 | 1 | Comum | 6 / 3 |
| small_graveyard_structure | small_graveyard | 56/26 | 1 | Incomum | 6 / 3 |
| small_mountain_grave_structure | small_mountain_grave | 33/22 | 1 | Comum | 6 / 3 |
| small_savanna_grave_structure | small_savanna_grave | 33/25 | 1 | Comum | 6 / 3 |

## `gtbcs_geomancy_plus` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| geomancer_tower | geomancer_tower | 70/35 | 1 | Rara | 5 / 3 |

## `iceandfire` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| gorgon_temple | gorgon_temple | 97/48 | 1 | Rara | 6 / 3 |
| graveyard | graveyard | 88/44 | 1 | Rara | 6 / 3 |
| mausoleum | mausoleum | 106/53 | 1 | Muito rara | 6 / 3 |

## `idas` (8)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| idas_common | abandonedhouse, bearclaw_inn, hermits_hollow (+26) | 67/36 | 1 | Rara | None / 2 |
| idas_nether | ancient_portal/nether_ancient_portal, necromancers_spire | 112/65 | 1 | Muito rara | None / 2 |
| idas_ocean | sunken_ship/sunken_ship, sunken_ship/sunken_ship_coral, sunken_ship/sunken_ship_ruins (+1) | 112/50 | 1 | Muito rara | None / 3 |
| idas_rare | pillager_fortress, labyrinth, bazaar (+10) | 144/70 | 1 | Muito rara | None / 2 |
| idas_small | cottage, animal_den/forest_den, animal_den/polar_bear_den (+27) | 83/37 | 1 | Rara | None / 2 |
| idas_small_nether | animal_den/foxhound_den, nether_pump_camp | 60/30 | 1 | Incomum | None / 3 |
| idas_underground | underground_camp/underground_camp, underground_camp/underground_camp_deep | 55/28 | 1 | Incomum | None / 1 |
| idas_underground_rare | ancient_portal/ancient_portal, nexus | 192/114 | 1 | Lendária | None / 2 |

## `illagerinvasion` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| firecaller_hut | firecaller_hut | 37/25 | 1 | Incomum | 5 / 3 |
| illager_fort | illager_fort | 37/25 | 0.2 | Rara | 10 / 3 |
| illusioner_tower | illusioner_tower | 55/32 | 1 | Incomum | 10 / 3 |
| labyrinth | labyrinth | 80/40 | 1 | Rara | 10 / 3 |
| sorcerer_hut | sorcerer_hut | 24/16 | 1 | Comum | 5 / 3 |

## `imst` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| common | beehouse, sunflower_farm, berry_house (+18) | 42/21 | 1 | Incomum | 5 / 3 |
| rare | flowerdome, pyramid, el_dorado (+6) | 56/28 | 1 | Incomum | 5 / 3 |

## `infectious` (23)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| abandoned_church | abandoned_church | 114/53 | 1 | Muito rara | 6 / 3 |
| abandoned_house_huge | abandoned_house_huge | 150/62 | 1 | Muito rara | 6 / 3 |
| abandoned_house_medium_0 | abandoned_house_medium_0 | 97/44 | 1 | Rara | 6 / 3 |
| abandoned_house_medium_1 | abandoned_house_medium_1 | 92/42 | 1 | Rara | 6 / 3 |
| abandoned_house_medium_2 | abandoned_house_medium_2 | 97/44 | 1 | Rara | 6 / 3 |
| abandoned_house_small_0 | abandoned_house_small_0 | 57/26 | 1 | Incomum | 6 / 3 |
| abandoned_house_small_1 | abandoned_house_small_1 | 62/28 | 1 | Rara | 6 / 3 |
| abandoned_trader_house | abandoned_trader_house | 88/35 | 1 | Rara | 6 / 3 |
| armored_truck | armored_truck | 62/26 | 1 | Rara | 6 / 3 |
| bear_trap | bear_trap | 14/5 | 1 | Comum | 5 / 3 |
| bunker | bunker | 88/40 | 1 | Rara | 6 / 3 |
| bus | bus | 48/22 | 1 | Incomum | 6 / 3 |
| crashed_helicopter | crashed_helicopter | 88/40 | 1 | Rara | 6 / 3 |
| green_tank | green_tank | 84/40 | 1 | Rara | 6 / 3 |
| military_base | military_base | 167/88 | 1 | Lendária | 6 / 4 |
| mines | mines | 14/4 | 1 | Comum | 5 / 3 |
| radio_tower | radio_tower | 31/18 | 1 | Comum | 6 / 3 |
| swat_truck | swat_truck | 90/42 | 1 | Rara | 6 / 3 |
| trader_house_crafter | trader_house_crafter | 79/35 | 1 | Rara | 6 / 3 |
| trader_house_undead_collector | trader_house_undead_collector | 88/40 | 1 | Rara | 6 / 3 |
| truck | truck | 90/42 | 1 | Rara | 6 / 3 |
| villager_outpost | villager_outpost | 129/64 | 1 | Muito rara | 6 / 5 |
| yellow_tank | yellow_tank | 110/48 | 1 | Muito rara | 6 / 3 |

## `irons_spellbooks` (9)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_battleground | ancient_battleground | 66/31 | 1 | Rara | 5 / 4 |
| catacombs | catacombs | 92/58 | 1 | Rara | 5 / 3 |
| citadel | citadel | 119/84 | 1 | Muito rara | 5 / 4 |
| evoker_fort | evoker_fort | 110/66 | 1 | Muito rara | 5 / 4 |
| ice_spider_den | ice_spider_den | 110/66 | 1 | Muito rara | 5 / 3 |
| impaled_icebreaker | impaled_icebreaker | 70/40 | 1 | Rara | 5 / 4 |
| mangrove_hut | mangrove_hut | 48/28 | 1 | Incomum | 5 / 3 |
| mountain_tower | mountain_tower | 70/44 | 1 | Rara | 5 / 3 |
| pyromancer_tower | pyromancer_tower | 110/66 | 1 | Muito rara | 5 / 3 |

## `legendary_monsters` (13)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_stronghold | ancient_stronghold | 90/40 | 1 | Rara | 6 / None |
| ancient_tower_remains | ancient_tower_remains | 57/31 | 1 | Incomum | 5 / 3 |
| cloudy_temple | cloudy_temple | 70/32 | 1 | Rara | 6 / 4 |
| collapsed_kingdom | collapsed_kingdom | 88/62 | 1 | Rara | 5 / 4 |
| frostbitten_temple | frostbitten_temple | 58/26 | 1 | Incomum | 6 / 3 |
| lava_eater_spawn | lava_eater_spawn | 40/20 | 1 | Incomum | 5 / 3 |
| mossy_temple | mossy_temple | 54/24 | 1 | Incomum | 6 / 3 |
| ruined_pyramid | ruined_pyramid | 62/28 | 1 | Rara | 6 / 3 |
| shulker_tower | shulker_tower | 57/31 | 1 | Incomum | 5 / 3 |
| skeletosaurus_nest | skeletosaurus_nest | 40/20 | 1 | Incomum | 5 / 3 |
| soul_fortress_remains | soul_fortress_remains | 50/28 | 1 | Incomum | 5 / 3 |
| space_station | space_station | 140/80 | 0.75 | Muito rara | 5 / 4 |
| warped_fungussus_nest | warped_fungussus_nest | 40/20 | 1 | Incomum | 5 / 3 |

## `minecolonies` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| amazon_camp | amazon_camp | 48/22 | 1 | Incomum | 5 / 3 |
| barbarian_camp | barbarian_camp | 48/22 | 1 | Incomum | 5 / 3 |
| desert_camp | desert_camp | 48/22 | 1 | Incomum | 5 / 3 |
| empty_colony | medieval_birch_colony, medieval_oak_colony, medieval_spruce_colony (+9) | 84/40 | 1 | Rara | 5 / 4 |
| ship | ship | 70/32 | 1 | Rara | 5 / 3 |

## `minecraft` (6)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_cities | ancient_city | 77/32 | 0.05 | Lendária | — |
| nether_complexes | fortress, bastion_remnant | 64/14 | 1 | Rara | — |
| ocean_monuments | monument | 77/18 | 1 | Rara | — |
| pillager_outposts | pillager_outpost | 71/19 | 1 | Rara | 10 / 5 |
| villages | village_plains, village_desert, village_taiga (+2) | 24/8 | 1 | Comum | — |
| woodland_mansions | mansion | 141/36 | 1 | Muito rara | 5 / 4 |

## `mowziesmobs` (4)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| frostmaw_spawns | frostmaw_spawn | 80/30 | 1 | Rara | 10 / 3 |
| monasteries | monastery | 80/30 | 1 | Rara | 5 / 3 |
| umvuthana_groves | umvuthana_grove | 50/20 | 1 | Incomum | 10 / 3 |
| wrought_chambers | wrought_chamber | 60/30 | 1 | Incomum | 5 / 3 |

## `plenty_of_golems` (12)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| amethyst_golem_structure | amethyst_golem_structure | 52/24 | 1 | Incomum | 6 / 3 |
| ancient_prismarine_structure | ancient_prismarine_structure | 104/48 | 1 | Rara | 6 / 3 |
| basalt_golem_structers | basalt_golem_structers | 32/18 | 1 | Comum | 5 / 3 |
| dark_oak_golem_structure | dark_oak_golem_structure | 52/24 | 1 | Incomum | 6 / 3 |
| dispenser_structure | dispenser_structure | 52/24 | 1 | Incomum | 6 / 3 |
| dungeon_golem_structure | dungeon_golem_structure | 52/24 | 1 | Incomum | 6 / 3 |
| first_of_sand_structure | first_of_sand_structure | 52/24 | 1 | Incomum | 6 / 3 |
| first_of_the_village_structure | first_of_the_village_structure | 84/38 | 1 | Rara | 6 / 3 |
| first_of_tundra_structure | first_of_tundra_structure | 52/24 | 1 | Incomum | 6 / 3 |
| guardian_of_the_deep_structure | guardian_of_the_deep_structure | 104/48 | 1 | Rara | 6 / 3 |
| obsidian_golem_structure | obsidian_golem_structure | 32/18 | 1 | Comum | 5 / 3 |
| spruce_giant_golem_structure | spruce_giant_golem_structure | 52/24 | 1 | Incomum | 6 / 3 |

## `repurposed_structures` (32)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_cities_end | ancient_city_end | 282/146 | 1 | Lendária | — |
| ancient_cities_nether | ancient_city_nether | 1280/733 | 1 | Lendária | None / 3 |
| ancient_cities_overworld | ancient_city_ocean | 544/322 | 1 | Lendária | None / 3 |
| bastions_overworld | bastion_underground | 432/258 | 1 | Lendária | None / 7 |
| cities_nether | city_nether | 320/180 | 1 | Lendária | None / 4 |
| cities_overworld | city_overworld | 448/252 | 1 | Lendária | None / 3 |
| fortresses_overworld | fortress_jungle | 141/73 | 1 | Muito rara | 5 / 4 |
| igloos_overworld | igloo_grassy, igloo_stone, igloo_mangrove (+1) | 101/45 | 1 | Rara | 5 / 3 |
| mansions_mangrove | mansion_mangrove | 384/159 | 1 | Lendária | None / 4 |
| mansions_overworld | mansion_birch, mansion_oak, mansion_taiga (+4) | 634/331 | 1 | Lendária | 5 / 4 |
| monuments_nether | monument_nether | 1024/445 | 1 | Lendária | None / 3 |
| monuments_overworld | monument_jungle, monument_icy, monument_desert | 291/143 | 1 | Lendária | None / 3 |
| outposts_end | outpost_end | 195/88 | 1 | Lendária | None / 5 |
| outposts_nether | outpost_nether_brick, outpost_warped, outpost_crimson | 208/77 | 1 | Lendária | None / 3 |
| outposts_overworld | outpost_badlands, outpost_birch, outpost_desert (+7) | 145/79 | 1 | Muito rara | 5 / 5 |
| pyramids_end | pyramid_end | 218/103 | 1 | Lendária | — |
| pyramids_mushroom | pyramid_mushroom | 99/47 | 1 | Rara | 5 / 3 |
| pyramids_nether | pyramid_nether | 144/64 | 1 | Muito rara | None / 3 |
| pyramids_overworld | pyramid_badlands, pyramid_dark_forest, pyramid_snowy (+5) | 146/74 | 1 | Muito rara | 5 / 3 |
| ruined_portals_end | ruined_portal_end | 182/71 | 1 | Lendária | — |
| ruins_nether | ruins_nether | 115/10 | 1 | Muito rara | None / 3 |
| ruins_overworld | ruins_land_warm, ruins_land_hot, ruins_land_cold (+1) | 192/83 | 1 | Lendária | 5 / 3 |
| shipwrecks_end | shipwreck_end | 77/38 | 1 | Rara | — |
| shipwrecks_nether | shipwreck_nether_bricks, shipwreck_crimson, shipwreck_warped | 67/38 | 1 | Rara | None / 2 |
| strongholds_end | stronghold_end | 320/154 | 1 | Lendária | — |
| strongholds_nether | stronghold_nether | 432/170 | 1 | Lendária | None / 3 |
| temples_nether | temple_nether_wasteland, temple_nether_basalt, temple_nether_warped (+2) | 106/48 | 1 | Muito rara | None / 3 |
| temples_overworld | temple_taiga, temple_ocean | 143/87 | 1 | Muito rara | 5 / 3 |
| villages_mushroom | village_mushroom | 64/27 | 1 | Rara | 5 / 5 |
| villages_nether | village_crimson, village_warped | 106/54 | 1 | Muito rara | None / 6 |
| villages_overworld | village_badlands, village_bamboo, village_birch (+8) | 26/13 | 1 | Comum | 5 / 5 |
| witch_huts_overworld | witch_hut_oak, witch_hut_taiga, witch_hut_birch (+3) | 150/82 | 1 | Muito rara | 5 / 3 |

## `swem` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| lonely_cottage_abandoned | lonely_cottage_abandoned | 176/88 | 1 | Lendária | 5 / 3 |

## `tconstruct` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| end_sky_island | end_slime_island | 22/5 | 0.5 | Comum | 5 / 3 |
| overworld_ocean_island | earth_slime_island, ocean_skyslime_island | 60/18 | 0.5 | Rara | — |
| overworld_sky_island | sky_slime_island, clay_island | 64/24 | 0.5 | Rara | 5 / 3 |

## `tf_dnv` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| twilight_village | twilight_village | 34/8 | 1 | Comum | — |

## `tickinghours` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bloom_tower | bloom_tower | 56/28 | 1 | Incomum | 5 / 3 |
| chrono_tower | chrono_tower | 80/44 | 1 | Rara | 6 / 4 |
| dream_castle | dream_castle | 160/80 | 1 | Muito rara | 6 / 4 |
| resonancy_tower | resonancy_tower | 100/60 | 1 | Rara | 6 / 4 |
| thread_library | thread_library | 110/66 | 1 | Muito rara | 6 / 4 |

## `traveloptics` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| aqua_mage_tower | aqua_mage_tower | 60/28 | 1 | Incomum | 5 / 3 |
| echo_shrine | echo_shrine | 35/21 | 1 | Comum | 5 / 3 |
| void_cathedral | void_cathedral | 130/70 | 1 | Muito rara | 5 / 4 |

## `wind_spellbooks` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| windmill | windmill | 75/44 | 1 | Rara | 5 / 3 |
