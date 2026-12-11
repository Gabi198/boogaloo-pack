// data/<ns>/anim_controllers/<id>.js. Every thematic:suit_controllers field, merged after the engine's thematic:armor;
// later ids win idle/states/effect_clips, while_active and trigger_clips_from add up.
animController("thematic:suit_controllers", suit => {
    suit.set({
        // Clip looped when no state holds.
        idle: "misc.idle",
        // First state whose when holds replaces idle. play: "loop" (default), "once" or "hold".
        states: [
            { clip: "riding.glider", play: "hold", when: { riding: "#mypack:gliders", vehicle_moving: true } },
            { clip: "wings.folded", when: { trait: "glide" } }
        ],
        // One controller per entry: its clip while when holds, idle otherwise. transition: blend ticks.
        while_active: [
            { controller: "WingFold", clip: "wings.fold_loop", play: "loop", when: { flag: "wings_folded" }, transition: 2 }
        ],
        // Clips from GeckoLib animation files whose path holds one of these can be triggered by name.
        trigger_clips_from: ["mypack_armor"],
        // Player-animator clip a status effect applies, by effect id.
        effect_clips: {
            "thematic:stun": "mypack:dazed"
        }
    });
});
