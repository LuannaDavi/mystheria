# Mysthéria — Estruturas do mundo (resumo para quem escreve as missões)

Gerado a partir dos arquivos `structure_set` do KubeJS (`.minecraft/kubejs/data/<mod>/worldgen/structure_set/`), em 01/01/2027, **já com o espaçamento ×1,4** aplicado para deixar o mundo menos saturado. São **227 conjuntos de estruturas** de **38 mods** com espaçamento ajustado pelo pack. Estruturas que não aparecem aqui usam o espaçamento original do próprio mod. Os ninhos e cavernas de dragão e as cavernas de hydra do Ice and Fire não são `structure_set`: são *features* controladas em `config/iceandfire-common.toml` e ficaram bem mais raros.

## Como ler

- **Espaçamento / separação:** distância média e mínima entre estruturas do mesmo conjunto, em chunks (1 chunk = 16 blocos). Número maior = mais rara e mais distante.
- **Frequência:** fração de tentativas que de fato geram (1 = todas).
- **Raridade (efetiva):** espaçamento ÷ √frequência. Menos de 36 = Comum; até 62 = Incomum; até 105 = Rara; até 165 = Muito rara; acima disso = Lendária. Os limites são os mesmos da versão anterior do documento; por causa do ×1,4 muitos conjuntos subiram de classe.
- **Vilas / super:** distância mínima, em chunks, de vilas e de estruturas grandes do `#mysteria:avoid/…`.
- O novo espaçamento só vale para chunks ainda não gerados.

## Resumo por raridade

| Raridade | Conjuntos |
|---|---|
| Comum | 7 |
| Incomum | 32 |
| Rara | 69 |
| Muito rara | 79 |
| Lendária | 40 |

## `alexscaves` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ferrocave | ferrocave | 8/4 | 1 | Comum | — |

## `apotheosis` (4)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| tower_leaf | tower_leaf | 62/46 | 1 | Incomum | — |
| tower_main | tower_main | 84/63 | 1 | Rara | — |
| tower_sand | tower_sand | 62/46 | 1 | Incomum | — |
| tower_spruce | tower_spruce | 73/55 | 1 | Rara | — |

## `ars_nouveau` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| wilden_den_set | hunter_wilden_den, guardian_wilden_den, stalker_wilden_den | 45/13 | 1 | Incomum | 5 / 3 |

## `bakery` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bakery | bakery | 112/56 | 1 | Muito rara | 5 / 3 |

## `biomeswevegone` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| aspen_manors | aspen_manor_1, aspen_manor_2 | 108/49 | 1 | Muito rara | 6 / 4 |
| prairie_houses | prairie_house, abandoned_prairie_house | 55/25 | 1 | Incomum | 6 / 4 |
| villages | village/forgotten, village/skyris, village/salem (+3) | 35/10 | 1 | Comum | 5 / 5 |

## `block_factorys_bosses` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| dragon_tower | dragon_tower | 182/84 | 1 | Lendária | 6 / 4 |
| kraken_ship | kraken_ship | 84/39 | 1 | Rara | 5 / 4 |
| sandworm_nest | sandworm_nest | 98/45 | 1 | Rara | 6 / 3 |
| underworld_arena | underworld_arena | 126/63 | 1 | Muito rara | 5 / 4 |
| yeti_hideout | yeti_hideout | 64/28 | 1 | Rara | 6 / 3 |

## `born_in_chaos_v1` (31)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| clown_caravan_plains | clown_caravan_plains | 148/10 | 1 | Muito rara | 5 / 3 |
| clown_caravan_savanna | clown_caravan_savanna | 111/13 | 1 | Muito rara | 5 / 3 |
| clown_caravan_taiga | clown_caravan_taiga | 98/10 | 1 | Rara | 5 / 3 |
| dark_tower_forest | dark_tower_forest | 92/17 | 1 | Rara | 5 / 3 |
| dark_tower_plain | dark_tower_plain | 105/17 | 1 | Rara | 5 / 3 |
| dark_tower_taiga | dark_tower_taiga | 92/13 | 1 | Rara | 5 / 3 |
| farm | farm | 80/7 | 1 | Rara | 5 / 3 |
| firewell | firewell | 80/11 | 1 | Rara | 5 / 3 |
| grave_2003wise | grave_2003wise | 118/13 | 1 | Muito rara | 5 / 3 |
| grave_2_dling | grave_2_dling | 118/11 | 1 | Muito rara | 5 / 3 |
| grave_d_4rk_devil_x | grave_d_4rk_devil_x | 74/7 | 1 | Rara | 5 / 3 |
| grave_darktitan | grave_darktitan | 129/18 | 1 | Muito rara | 5 / 3 |
| grave_derivas | grave_derivas | 111/13 | 1 | Muito rara | 5 / 3 |
| grave_euthymia | grave_euthymia | 123/13 | 1 | Muito rara | 5 / 3 |
| grave_feral | grave_feral | 118/11 | 1 | Muito rara | 5 / 3 |
| grave_fubuki_banzai | grave_fubuki_banzai | 104/13 | 1 | Rara | 5 / 3 |
| grave_memesus | grave_memesus | 125/14 | 1 | Muito rara | 5 / 3 |
| grave_mike_and_rory | grave_mike_and_rory | 105/7 | 1 | Rara | 5 / 3 |
| grave_nino_4416 | grave_nino_4416 | 118/11 | 1 | Muito rara | 5 / 3 |
| grave_orion | grave_orion | 123/15 | 1 | Muito rara | 5 / 3 |
| grave_petasi | grave_petasi | 111/13 | 1 | Muito rara | 5 / 3 |
| grave_plug | grave_plug | 123/13 | 1 | Muito rara | 5 / 3 |
| grave_rotborne | grave_rotborne | 119/8 | 1 | Muito rara | 5 / 3 |
| grave_somfunambulist | grave_somfunambulist | 123/15 | 1 | Muito rara | 5 / 3 |
| grave_tem_187 | grave_tem_187 | 141/7 | 1 | Muito rara | 5 / 3 |
| grave_the_gentleman_frog | grave_the_gentleman_frog | 74/7 | 1 | Rara | 5 / 3 |
| gravecarrionexe | gravecarrionexe | 123/11 | 1 | Muito rara | 5 / 3 |
| infernal_pumpkin | infernal_pumpkin | 45/7 | 1 | Incomum | 5 / 3 |
| mound_of_hounds | mound_of_hounds | 62/4 | 1 | Incomum | 5 / 3 |
| observation_tower_forest | observation_tower_forest | 154/15 | 1 | Muito rara | 5 / 3 |
| observation_tower_plains | observation_tower_plains | 154/15 | 1 | Muito rara | 5 / 3 |

## `brazil_legends` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| cuca_hut | cuca_hut | 56/28 | 1 | Incomum | 5 / 3 |
| lost_cathedral | lost_cathedral | 112/56 | 1 | Muito rara | 5 / 3 |
| saci_deposit | saci_deposit | 28/11 | 1 | Comum | 5 / 3 |

## `butchery` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| vindicator_butchers_house | vindicator_butchers_house | 445/444 | 1 | Lendária | 5 / 3 |

## `bygonenether` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bunker | bunker | 98/45 | 1 | Rara | 6 / 3 |
| catacomb | catacomb | 84/39 | 1 | Rara | 8 / 3 |
| citadel | citadel | 45/20 | 1 | Incomum | 4 / 3 |
| piglin_manor | piglin_manor | 67/31 | 1 | Rara | 6 / 3 |
| portlet | portlet | 140/70 | 1 | Muito rara | 5 / 3 |

## `cataclysm` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_factory | ancient_factory | 139/87 | 1 | Muito rara | 5 / 4 |
| ruined_citadel | ruined_citadel | 126/70 | 1 | Muito rara | 5 / 4 |

## `companions` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| companions_babayaga | companions_babayaga | 49/13 | 1 | Incomum | 5 / 3 |
| companions_factory | companions_factory | 98/13 | 1 | Rara | 5 / 3 |
| companions_monkey_temple | companions_monkey_temple | 62/25 | 1 | Incomum | 5 / 3 |
| companions_teddytower | companions_teddytower | 98/36 | 1 | Rara | 5 / 3 |
| companions_tent | companions_tent | 36/6 | 1 | Incomum | 5 / 3 |

## `dungeons_arise` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| major_structures | bandit_village, ceryneian_hind, coliseum (+28) | 237/171 | 1 | Lendária | 6 / 4 |
| minor_structures | fishing_hut, wishing_well, jungle_tree_house (+3) | 139/62 | 1 | Muito rara | 6 / 3 |

## `dungeons_arise_seven_seas` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| minor_structures | unicorn_galleon, pirate_junk, small_yacht (+2) | 126/56 | 1 | Muito rara | 6 / — |

## `ecologics` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| desert_ruins | desert_ruin | 39/10 | 1 | Incomum | 5 / 3 |

## `fdbosses` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| chesed_arena | chesed_arena | 123/62 | 1 | Muito rara | 5 / 4 |
| geburah_arena | geburah_arena | 154/77 | 1 | Muito rara | 5 / 4 |
| malkuth_arena | malkuth_arena | 182/112 | 1 | Lendária | 5 / 4 |

## `goblins_tyranny` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| goblins_caravan | goblins_caravan | 36/18 | 1 | Incomum | 5 / 5 |
| goblins_spot | goblins_spot | 50/25 | 1 | Incomum | 5 / 5 |
| goblinscamp | goblinscamp | 43/25 | 1 | Incomum | 5 / 5 |

## `goodending` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| revamped_swamp_hut | revamped_swamp_hut | 39/10 | 1 | Incomum | 5 / 3 |

## `graveyard` (17)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| altar_structure | altar | 118/53 | 1 | Muito rara | 6 / 3 |
| crypt_structure | crypt | 95/43 | 1 | Rara | 6 / 3 |
| dead_tree_structure | dead_tree | 111/55 | 1 | Muito rara | 6 / 3 |
| giant_mushroom_structure | giant_mushroom | 134/60 | 1 | Muito rara | 6 / 3 |
| haunted_house_structure | haunted_house | 78/36 | 1 | Rara | 6 / 3 |
| large_graveyard_structure | large_graveyard | 98/45 | 1 | Rara | 6 / 4 |
| lich_prison_structure | lich_prison | 473/213 | 1 | Lendária | 6 / 3 |
| medium_graveyard_structure | medium_graveyard | 71/32 | 1 | Rara | 6 / 3 |
| memorial_tree_structure | memorial_tree | 56/25 | 1 | Incomum | 6 / 3 |
| mushroom_grave_structure | mushroom_grave | 95/64 | 1 | Rara | 6 / 3 |
| ruins_structure | ruins | 63/46 | 1 | Rara | 6 / 3 |
| small_desert_grave_structure | small_desert_grave | 78/36 | 1 | Rara | 6 / 3 |
| small_desert_graveyard_structure | small_desert_graveyard | 126/56 | 1 | Muito rara | 6 / 3 |
| small_grave_structure | small_grave | 46/34 | 1 | Incomum | 6 / 3 |
| small_graveyard_structure | small_graveyard | 78/36 | 1 | Rara | 6 / 3 |
| small_mountain_grave_structure | small_mountain_grave | 46/31 | 1 | Incomum | 6 / 3 |
| small_savanna_grave_structure | small_savanna_grave | 46/35 | 1 | Incomum | 6 / 3 |

## `gtbcs_geomancy_plus` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| geomancer_tower | geomancer_tower | 98/49 | 1 | Rara | 5 / 3 |

## `iceandfire` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| gorgon_temple | gorgon_temple | 136/67 | 1 | Muito rara | 6 / 3 |
| graveyard | graveyard | 123/62 | 1 | Muito rara | 6 / 3 |
| mausoleum | mausoleum | 148/74 | 1 | Muito rara | 6 / 3 |

## `idas` (8)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| idas_common | abandonedhouse, bearclaw_inn, hermits_hollow (+26) | 94/50 | 1 | Rara | — / 2 |
| idas_nether | ancient_portal/nether_ancient_portal, necromancers_spire | 157/91 | 1 | Muito rara | — / 2 |
| idas_ocean | sunken_ship/sunken_ship, sunken_ship/sunken_ship_coral, sunken_ship/sunken_ship_ruins (+1) | 157/70 | 1 | Muito rara | — / 3 |
| idas_rare | pillager_fortress, labyrinth, bazaar (+10) | 202/98 | 1 | Lendária | — / 2 |
| idas_small | cottage, animal_den/forest_den, animal_den/polar_bear_den (+27) | 116/52 | 1 | Muito rara | — / 2 |
| idas_small_nether | animal_den/foxhound_den, nether_pump_camp | 84/42 | 1 | Rara | — / 3 |
| idas_underground | underground_camp/underground_camp, underground_camp/underground_camp_deep | 77/39 | 1 | Rara | — / 1 |
| idas_underground_rare | ancient_portal/ancient_portal, nexus | 269/160 | 1 | Lendária | — / 2 |

## `illagerinvasion` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| firecaller_hut | firecaller_hut | 52/35 | 1 | Incomum | 5 / 3 |
| illager_fort | illager_fort | 52/35 | 0,2 | Muito rara | 10 / 3 |
| illusioner_tower | illusioner_tower | 77/45 | 1 | Rara | 10 / 3 |
| labyrinth | labyrinth | 112/56 | 1 | Muito rara | 10 / 3 |
| sorcerer_hut | sorcerer_hut | 34/22 | 1 | Comum | 5 / 3 |

## `imst` (2)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| common | beehouse, sunflower_farm, berry_house (+18) | 59/29 | 1 | Incomum | 5 / 3 |
| rare | flowerdome, pyramid, el_dorado (+6) | 78/39 | 1 | Rara | 5 / 3 |

## `infectious` (23)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| abandoned_church | abandoned_church | 160/74 | 1 | Muito rara | 6 / 3 |
| abandoned_house_huge | abandoned_house_huge | 210/87 | 1 | Lendária | 6 / 3 |
| abandoned_house_medium_0 | abandoned_house_medium_0 | 136/62 | 1 | Muito rara | 6 / 3 |
| abandoned_house_medium_1 | abandoned_house_medium_1 | 129/59 | 1 | Muito rara | 6 / 3 |
| abandoned_house_medium_2 | abandoned_house_medium_2 | 136/62 | 1 | Muito rara | 6 / 3 |
| abandoned_house_small_0 | abandoned_house_small_0 | 80/36 | 1 | Rara | 6 / 3 |
| abandoned_house_small_1 | abandoned_house_small_1 | 87/39 | 1 | Rara | 6 / 3 |
| abandoned_trader_house | abandoned_trader_house | 123/49 | 1 | Muito rara | 6 / 3 |
| armored_truck | armored_truck | 87/36 | 1 | Rara | 6 / 3 |
| bear_trap | bear_trap | 20/7 | 1 | Comum | 5 / 3 |
| bunker | bunker | 123/56 | 1 | Muito rara | 6 / 3 |
| bus | bus | 67/31 | 1 | Rara | 6 / 3 |
| crashed_helicopter | crashed_helicopter | 123/56 | 1 | Muito rara | 6 / 3 |
| green_tank | green_tank | 118/56 | 1 | Muito rara | 6 / 3 |
| military_base | military_base | 234/123 | 1 | Lendária | 6 / 4 |
| mines | mines | 20/6 | 1 | Comum | 5 / 3 |
| radio_tower | radio_tower | 43/25 | 1 | Incomum | 6 / 3 |
| swat_truck | swat_truck | 126/59 | 1 | Muito rara | 6 / 3 |
| trader_house_crafter | trader_house_crafter | 111/49 | 1 | Muito rara | 6 / 3 |
| trader_house_undead_collector | trader_house_undead_collector | 123/56 | 1 | Muito rara | 6 / 3 |
| truck | truck | 126/59 | 1 | Muito rara | 6 / 3 |
| villager_outpost | villager_outpost | 181/90 | 1 | Lendária | 6 / 5 |
| yellow_tank | yellow_tank | 154/67 | 1 | Muito rara | 6 / 3 |

## `irons_spellbooks` (9)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_battleground | ancient_battleground | 92/43 | 1 | Rara | 5 / 4 |
| catacombs | catacombs | 129/81 | 1 | Muito rara | 5 / 3 |
| citadel | citadel | 167/118 | 1 | Lendária | 5 / 4 |
| evoker_fort | evoker_fort | 154/92 | 1 | Muito rara | 5 / 4 |
| ice_spider_den | ice_spider_den | 154/92 | 1 | Muito rara | 5 / 3 |
| impaled_icebreaker | impaled_icebreaker | 98/56 | 1 | Rara | 5 / 4 |
| mangrove_hut | mangrove_hut | 67/39 | 1 | Rara | 5 / 3 |
| mountain_tower | mountain_tower | 98/62 | 1 | Rara | 5 / 3 |
| pyromancer_tower | pyromancer_tower | 154/92 | 1 | Muito rara | 5 / 3 |

## `legendary_monsters` (13)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_stronghold | ancient_stronghold | 126/56 | 1 | Muito rara | 6 / — |
| ancient_tower_remains | ancient_tower_remains | 80/43 | 1 | Rara | 5 / 3 |
| cloudy_temple | cloudy_temple | 98/45 | 1 | Rara | 6 / 4 |
| collapsed_kingdom | collapsed_kingdom | 123/87 | 1 | Muito rara | 5 / 4 |
| frostbitten_temple | frostbitten_temple | 81/36 | 1 | Rara | 6 / 3 |
| lava_eater_spawn | lava_eater_spawn | 56/28 | 1 | Incomum | 5 / 3 |
| mossy_temple | mossy_temple | 76/34 | 1 | Rara | 6 / 3 |
| ruined_pyramid | ruined_pyramid | 87/39 | 1 | Rara | 6 / 3 |
| shulker_tower | shulker_tower | 80/43 | 1 | Rara | 5 / 3 |
| skeletosaurus_nest | skeletosaurus_nest | 56/28 | 1 | Incomum | 5 / 3 |
| soul_fortress_remains | soul_fortress_remains | 70/39 | 1 | Rara | 5 / 3 |
| space_station | space_station | 196/112 | 0,75 | Lendária | 5 / 4 |
| warped_fungussus_nest | warped_fungussus_nest | 56/28 | 1 | Incomum | 5 / 3 |

## `minecolonies` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| amazon_camp | amazon_camp | 67/31 | 1 | Rara | 5 / 3 |
| barbarian_camp | barbarian_camp | 67/31 | 1 | Rara | 5 / 3 |
| desert_camp | desert_camp | 67/31 | 1 | Rara | 5 / 3 |
| empty_colony | medieval_birch_colony, medieval_oak_colony, medieval_spruce_colony (+9) | 118/56 | 1 | Muito rara | 5 / 4 |
| ship | ship | 98/45 | 1 | Rara | 5 / 3 |

## `minecraft` (6)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_cities | ancient_city | 108/45 | 0,05 | Lendária | — |
| nether_complexes | fortress, bastion_remnant | 90/20 | 1 | Rara | — |
| ocean_monuments | monument | 108/25 | 1 | Muito rara | — |
| pillager_outposts | pillager_outpost | 99/27 | 1 | Rara | 10 / 5 |
| villages | village_plains, village_desert, village_taiga (+2) | 34/11 | 1 | Comum | — |
| woodland_mansions | mansion | 197/50 | 1 | Lendária | 5 / 4 |

## `mowziesmobs` (4)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| frostmaw_spawns | frostmaw_spawn | 112/42 | 1 | Muito rara | 10 / 3 |
| monasteries | monastery | 112/42 | 1 | Muito rara | 5 / 3 |
| umvuthana_groves | umvuthana_grove | 70/28 | 1 | Rara | 10 / 3 |
| wrought_chambers | wrought_chamber | 84/42 | 1 | Rara | 5 / 3 |

## `plenty_of_golems` (12)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| amethyst_golem_structure | amethyst_golem_structure | 73/34 | 1 | Rara | 6 / 3 |
| ancient_prismarine_structure | ancient_prismarine_structure | 146/67 | 1 | Muito rara | 6 / 3 |
| basalt_golem_structers | basalt_golem_structers | 45/25 | 1 | Incomum | 5 / 3 |
| dark_oak_golem_structure | dark_oak_golem_structure | 73/34 | 1 | Rara | 6 / 3 |
| dispenser_structure | dispenser_structure | 73/34 | 1 | Rara | 6 / 3 |
| dungeon_golem_structure | dungeon_golem_structure | 73/34 | 1 | Rara | 6 / 3 |
| first_of_sand_structure | first_of_sand_structure | 73/34 | 1 | Rara | 6 / 3 |
| first_of_the_village_structure | first_of_the_village_structure | 118/53 | 1 | Muito rara | 6 / 3 |
| first_of_tundra_structure | first_of_tundra_structure | 73/34 | 1 | Rara | 6 / 3 |
| guardian_of_the_deep_structure | guardian_of_the_deep_structure | 146/67 | 1 | Muito rara | 6 / 3 |
| obsidian_golem_structure | obsidian_golem_structure | 45/25 | 1 | Incomum | 5 / 3 |
| spruce_giant_golem_structure | spruce_giant_golem_structure | 73/34 | 1 | Rara | 6 / 3 |

## `repurposed_structures` (32)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| ancient_cities_end | ancient_city_end | 395/204 | 1 | Lendária | — |
| ancient_cities_nether | ancient_city_nether | 1792/1026 | 1 | Lendária | — / 3 |
| ancient_cities_overworld | ancient_city_ocean | 762/451 | 1 | Lendária | — / 3 |
| bastions_overworld | bastion_underground | 605/361 | 1 | Lendária | — / 7 |
| cities_nether | city_nether | 448/252 | 1 | Lendária | — / 4 |
| cities_overworld | city_overworld | 627/353 | 1 | Lendária | — / 3 |
| fortresses_overworld | fortress_jungle | 197/102 | 1 | Lendária | 5 / 4 |
| igloos_overworld | igloo_grassy, igloo_stone, igloo_mangrove (+1) | 141/63 | 1 | Muito rara | 5 / 3 |
| mansions_mangrove | mansion_mangrove | 538/223 | 1 | Lendária | — / 4 |
| mansions_overworld | mansion_birch, mansion_oak, mansion_taiga (+4) | 888/463 | 1 | Lendária | 5 / 4 |
| monuments_nether | monument_nether | 1434/623 | 1 | Lendária | — / 3 |
| monuments_overworld | monument_jungle, monument_icy, monument_desert | 407/200 | 1 | Lendária | — / 3 |
| outposts_end | outpost_end | 273/123 | 1 | Lendária | — / 5 |
| outposts_nether | outpost_nether_brick, outpost_warped, outpost_crimson | 291/108 | 1 | Lendária | — / 3 |
| outposts_overworld | outpost_badlands, outpost_birch, outpost_desert (+7) | 203/111 | 1 | Lendária | 5 / 5 |
| pyramids_end | pyramid_end | 305/144 | 1 | Lendária | — |
| pyramids_mushroom | pyramid_mushroom | 139/66 | 1 | Muito rara | 5 / 3 |
| pyramids_nether | pyramid_nether | 202/90 | 1 | Lendária | — / 3 |
| pyramids_overworld | pyramid_badlands, pyramid_dark_forest, pyramid_snowy (+5) | 204/104 | 1 | Lendária | 5 / 3 |
| ruined_portals_end | ruined_portal_end | 255/99 | 1 | Lendária | — |
| ruins_nether | ruins_nether | 161/14 | 1 | Muito rara | — / 3 |
| ruins_overworld | ruins_land_warm, ruins_land_hot, ruins_land_cold (+1) | 269/116 | 1 | Lendária | 5 / 3 |
| shipwrecks_end | shipwreck_end | 108/53 | 1 | Muito rara | — |
| shipwrecks_nether | shipwreck_nether_bricks, shipwreck_crimson, shipwreck_warped | 94/53 | 1 | Rara | — / 2 |
| strongholds_end | stronghold_end | 448/216 | 1 | Lendária | — |
| strongholds_nether | stronghold_nether | 605/238 | 1 | Lendária | — / 3 |
| temples_nether | temple_nether_wasteland, temple_nether_basalt, temple_nether_warped (+2) | 148/67 | 1 | Muito rara | — / 3 |
| temples_overworld | temple_taiga, temple_ocean | 200/122 | 1 | Lendária | 5 / 3 |
| villages_mushroom | village_mushroom | 90/38 | 1 | Rara | 5 / 5 |
| villages_nether | village_crimson, village_warped | 148/76 | 1 | Muito rara | — / 6 |
| villages_overworld | village_badlands, village_bamboo, village_birch (+8) | 36/18 | 1 | Incomum | 5 / 5 |
| witch_huts_overworld | witch_hut_oak, witch_hut_taiga, witch_hut_birch (+3) | 210/115 | 1 | Lendária | 5 / 3 |

## `swem` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| lonely_cottage_abandoned | lonely_cottage_abandoned | 246/123 | 1 | Lendária | 5 / 3 |

## `tconstruct` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| end_sky_island | end_slime_island | 31/7 | 0,5 | Incomum | 5 / 3 |
| overworld_ocean_island | earth_slime_island, ocean_skyslime_island | 84/25 | 0,5 | Muito rara | — |
| overworld_sky_island | sky_slime_island, clay_island | 90/34 | 0,5 | Muito rara | 5 / 3 |

## `tf_dnv` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| twilight_village | twilight_village | 48/11 | 1 | Incomum | — |

## `tickinghours` (5)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| bloom_tower | bloom_tower | 78/39 | 1 | Rara | 5 / 3 |
| chrono_tower | chrono_tower | 112/62 | 1 | Muito rara | 6 / 4 |
| dream_castle | dream_castle | 224/112 | 1 | Lendária | 6 / 4 |
| resonancy_tower | resonancy_tower | 140/84 | 1 | Muito rara | 6 / 4 |
| thread_library | thread_library | 154/92 | 1 | Muito rara | 6 / 4 |

## `traveloptics` (3)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| aqua_mage_tower | aqua_mage_tower | 84/39 | 1 | Rara | 5 / 3 |
| echo_shrine | echo_shrine | 49/29 | 1 | Incomum | 5 / 3 |
| void_cathedral | void_cathedral | 182/98 | 1 | Lendária | 5 / 4 |

## `wind_spellbooks` (1)

| Conjunto | Estruturas | Espaç./sep. | Freq. | Raridade | Vilas / super |
|---|---|---|---|---|---|
| windmill | windmill | 105/62 | 1 | Rara | 5 / 3 |
