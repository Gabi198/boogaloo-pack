# Thematic content pack: format reference

<!-- Created by /thematic pack new. CLAUDE.md imports this file. -->

This folder is a Thematic content pack: JSON data, JavaScript abilities and art. Java is not needed. Behaviour comes from
ability types that ship with Thematic, or from a script when no type fits. The pack starts with one working suit
(`example_suit`, collection `my_pack`), four abilities, a flight profile, a gun and a HUD. `README.md` lists every file.

## Docs

Full docs are in `<gameDir>/thematic/docs/`, rewritten at every launch so they match the installed version. From a pack in
`thematic/packs/<pack>` that is `../../docs/`. Below, `DOCS/` means that folder.

- `DOCS/addon-format.md`: one section per content kind (suits, abilities, tuning, throwables, items, guns, HUDs, flight profiles). Read the section before writing that kind.
- `DOCS/content-types.md`: every other content kind (arrows, blocks, criminals, entities, status effects, vfx...) with fields and hooks.
- `DOCS/ability-types.md` / `.json`: every ability type and its fields.
- `DOCS/thematic.d.ts`: the script API. If a function, option or string is not declared there, the game does not have it. Read it before writing a script.
- `DOCS/examples/`: a minimal and a full example per kind; `examples/README.md` is the index.
- Thematic's own content: every Thematic jar in `mods/` is a zip in this layout. `unzip -l mods/thematic-*.jar 'data/thematic/ability/*'` lists it, `unzip -p <jar> <path>` prints a file. Copy the closest one and change the id. Never edit the jar.

## Layout and naming

- Content is `data/<namespace>/<kind>/.../<id>.json` or `.js`; art and lang are `assets/<namespace>/...`. This pack uses the namespace `thematic`.
- The file name is the id. Folders only organise (an armor's folder is also its collection). Two files with one name under one kind, in any folders or as `x.js` beside `x.json`, are an error and neither loads.
- Ids are lower_snake_case. A suit id must not contain `alt`: the suit bench hides any recipe whose id has it.
- Give new ability ids the pack prefix (`my_pack_<name>`) so they never clash with a built-in. A built-in id like `punch` cannot be redefined by a new file.
- Keys starting with `_` in JSON (`_comment`) are ignored.
- Install by zipping the folder into `<gameDir>/mods/`, or keep it as a folder or zip in `<gameDir>/thematic/packs/` while developing. `DOCS/addon-format.md` > "Installing and shipping a pack".

## Suits

One suit is one chestpiece item. There are no helmet, leggings or boots items, and no item texture: the inventory icon is the 3D suit.

- `data/thematic/armors/<collection>/<id>.json`: the suit. Set `"wip": false`; left out it defaults to true (WIP tooltip, not on the suit bench).
- Fields: `tier`, `abilities` (`[{"identifier", "keybind"}]`), `stats`, `fighting_type`, `tags`, `flight_profile` (or `flight_type`, not both), `suit-recipe`, `attributes`, `cape`, `sounds`, `parent` (makes an alt). Table in `DOCS/addon-format.md` > Suits.
- Keybinds: `key.thematic.ability_1` to `ability_5`, `ultimate`, `utility`, `passive`, `equip_item`. `ability_0` is reload while a gun is held.
- `data/thematic/collections/<collection>.json`: `{"id", "name", "importance"}`.
- `assets/thematic/models/item/<id>.json`: always `{"parent": "thematic:item/thematic_armor"}`. Never make `textures/item/<id>.png`.
- Art, under the same id:
  - With a model: `assets/thematic/geo/armor/<id>.geo.json` (GeckoLib, 64x64 player-skin UV layout) and `textures/armor/<id>.png`. The PNG size must equal `texture_width` x `texture_height` in the geo.
  - Without a model: omit the geo. The suit wears the built-in skin-style model. Its texture is one 128x64 PNG: the 64x64 skin layout on the left (helmet, chest, arms, boots), and on the right the same layout where only body and legs are used (leggings).
- Optional recipe: `data/thematic/recipes/<id>.json` = `{"type": "thematic:suit_bench", "id": "thematic:<id>", "ingredients": [{"id", "Count"}], "result": {"id": "thematic:<id>", "Count": 1}}`, named by the suit's `"suit-recipe"`.
- Shared kits: a name in a suit's `tags` pulls in `data/<ns>/armor_tags/<id>.json`. See `DOCS/addon-format.md` > "Suit tags".
- Flight: `data/thematic/flight_profiles/<id>.json` is a parent (one of `thematic:no_hands`, `one_hand_left`, `one_hand_right`, `both_hands`, `jetpack`, `winged`) plus the differences; the suit names it with `flight_profile`. If the hero flies like everyone else, remove that line from the suit, then delete the file.

## Lang keys

`assets/thematic/lang/en_us.json` needs:
- `"item.thematic.<suit id>"`: the suit name.
- `"thematic.armor_collection.<collection>"`: the collection name.
- `"<ability id>"` and `"ability.thematic.<ability id>"` for each new ability (same text in both).
- `"item.thematic.<id>"` for any new item or gun.

## Abilities

Three ways to write one; all are `data/thematic/ability/.../<id>.*`, all go on a suit as `{"identifier": "<id>", "keybind": "..."}`.

1. From a type: `{"type": "thematic:<type>", ...fields}` in `<id>.json`. Types and fields: `DOCS/ability-types.md`. Example: `my_pack_example_ability.json`.
2. As composed JSON: `{"type": "thematic:composed", "parts": {"press": {"steps": [{"at": <seconds>, "do": [actions]}]}, "cooldown": {}}}`. Actions are listed in `DOCS/addon-format.md` > Actions. Example: `my_pack_shockwave.json`.
3. As a script (use this when a type does not fit): `ability/<folder>/<id>.js`. The folder is for you; the file name is the id. Examples: `ability/example_suit/`.

Script rules:
- Shape: `component(component => { component.cooldown(); component.press(press => { ... }); })`. Keys are `press`, `hold` or `toggle`; no key makes a passive. `component.phase("name", phase => ...)` is something the ability does for a while (`phase.lasts("duration")`, `phase.every(1, every => ...)`, `phase.on("hurt", guard, reaction => ...)`).
- The script runs once, at load, and builds the component. It never sees a player and never runs on key press; `press.wait(0.25)` moves a cursor, it does not block.
- Name callback parameters for what they are (`press`, `phase`, `target`), not `p` or `x`.
- Rhino runs it, not Node. Allowed: arrow functions, `let`/`const`, destructuring, template strings, `for...of`. Not allowed: default parameters, spread, classes, computed keys (the file will not load). A `const` inside a loop keeps its first value; use `let`.
- Check against the API: `npx -p typescript tsc -p jsconfig.json` in this folder prints nothing when every call matches `thematic.d.ts`. `jsconfig.json` reads `../../docs/thematic.d.ts`, which only resolves for a pack in `thematic/packs/`; elsewhere run `/thematic pack export-types <pack>` to copy the typings into `typings/`.
- More: `DOCS/addon-format.md` > "Ability components", "Phases", "Prefabs"; `DOCS/editor-setup.md`.

## Numbers: ability_stats and tuning

No gameplay number appears in an ability file or script. Numbers come from `data/thematic/ability_stats/<name>.json`:

```json
{
  "my_pack_kick_drop": { "cooldown": 8, "duration": 0, "range": 3, "damage": 10, "amplifier": 0,
                         "tuning": { "push_strength": 1.2 } }
}
```

- Key: the ability id (only the part after `:` counts). `cooldown` and `duration` are seconds, `range` is blocks, `damage` is hit points (2 = one heart), `amplifier` is the default effect level (0 = I). `disabled: true` turns the ability off. A field left out (or -1) is unset and the ability's default applies. Give every new ability an entry; the defaults are placeholders.
- In a script, an action with no `damage`, `radius`, `duration` or `amplifier` uses the entry. `tuned("damage")`, `tuned("radius")` (this is `range`), `tuned("duration")`, `tuned("amplifier")` read it; `tuned("radius", 0.5)` is half. `tuned("range")` is an error.
- Any other gameplay number (push, heal, box size, chance, speed, count) is a named key in the entry's `tuning` block, snake_case, read with `tuned("push_strength")` (JSON: `{"tuned": "push_strength"}`). Reuse the usual names (`push_strength`, `slowness_duration`, `box_x`, `heal`). Heal and overshield are in action-bar units (1000 = a full bar). Sounds, particles, offsets, visuals and animation beats may stay literal.
- Numbers for things that are not abilities (guns, items, entities) go in `data/<ns>/tuning/<name>.json` as `{"<subject>": {"<key>": <number>}}`. Projectile stats are `data/<ns>/projectile_stats/<group>.json`.
- Files are by character; the loader merges them all, so an id must be in one file only. Same path as a shipped file replaces it.
- Format: `DOCS/addon-format.md` > "Tuning: the ability_stats JSON".

## Guns and HUDs

- Guns are scripts: `data/thematic/guns/<folder>/<id>.js` = `gun(gun => { ... })`. File name is the id. JSON guns load too. Start from `guns/example_gun.js`; `example_base_shotgun.js` is an abstract base (`gun.abstract()`) that is never registered.
- Builder methods: `stats`, `recoil`, `sounds`, `aiming`, `timing`, `model`, `hud`, `fireModes`, `clip`, `effect`, `feature`, `reloadPhase`, `parent`, `abstract`. Every method and field is in `thematic.d.ts`. Times are milliseconds, damage is hit points.
- `gun.model("alfreds_shotgun")` borrows an existing gun's geo, animation and texture; still ship `assets/thematic/models/item/<id>.json` and a lang key.
- Guns are hitscan. There is no ammo item, projectile entity or custom explosion; reserve ammo is infinite.
- There is no draw animation. Declare `gun.clip(state, clip)` only for states the model animates. A reload phase's duration, its clip's `animation_length` and its last keyframe should be the same number.
- Gun effects: `data/thematic/gun_effects/<name>.js` = `gunEffect("MUZZLE_FLASH", { texture: "..." })`.
- HUD: `data/thematic/huds/<id>.js` = `hud(hud => { hud.text("{ammo} / {capacity}", { anchor, x, y, when }); hud.bar("reloadProgress", {...}); })`, used with `gun.hud("thematic:<id>")`. One HUD can serve every gun.
- Full reference: `DOCS/addon-format.md` > Guns, "Writing guns, gun effects and HUDs in JavaScript".

## Other content

Items (`data/<ns>/items/`), throwables, arrows, blocks, criminals, status effects, entities, vfx and the rest follow the same rules: file name is the id, `{"type": "thematic:<type>", ...}` in JSON or the kind's global in a `.js`. Use `DOCS/content-types.md` for fields and `DOCS/examples/<kind>/` to copy from. A new item needs `assets/thematic/models/item/<id>.json` and a lang key `item.thematic.<id>`.

## Reloading

- Restart the game: a new suit, item, gun, block or arrow; any change to a gun; a changed type or identity field on an item or Java-backed ability.
- `/reload` or `/thematic pack reload`: new ability ids, changed ability scripts (applied live to wearers), ability stats, suit edits, flight profiles, HUDs, tuning files. `/thematic pack reload <ability id>` re-reads one ability.
- `/thematic pack watch on [pack]` reloads on file save (folder packs only); `off` stops it.
- Lang and textures: resource reload (F3+T), or the Content app's Live reload.
- A file that is only broken keeps its last good version running while the error is reported.

## Checking your work

- `/thematic pack validate`: every file that failed to load, with file and field. Operators only.
- `/thematic pack errors [pack]`: every standing problem as `file:line: message`.
- The game log warns of `unknown field` with a "did you mean". Read it after loading.
- `npx -p typescript tsc -p jsconfig.json` for scripts.
- Tablet **Content** app: browse packs > collections > characters, see and edit each ability's stats, Pack tools (Reload, Show errors, Validate, Live reload, New pack, open folders), Changes (Export, Import). In-game edits are saved as overrides; Export writes them to `config/thematic/ability_changes/` so they can be copied into `ability_stats/`.
- Commands for single values: `/thematic ability get <id> <key>`, `set <id> <key> <number>`, `reset <id> [key]`, `export`, `import <file> [apply]`.

## Common mistakes

- Suit not showing: it is new, so restart. The JSON must sit in a collection folder under `armors/`.
- A suit naming `my_pack_x.json` instead of `my_pack_x`.
- A literal gameplay number in a script instead of `tuned(...)` and a stats entry.
- Reusing a built-in id, or defining one id in two files.
- A geo whose declared texture size differs from the PNG, or an item texture for a suit.
- `"wip"` left out on a finished suit.
