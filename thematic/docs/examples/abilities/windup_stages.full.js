// Hammer flight: fast flight waits for a 45-tick sprint, with wind-up stages (clips, chime), launch and repeating fly clips; glide when.
component(component => {
    component.cooldown();
    component.traits({
        flight: {
            hover: false,
            windup: {
                ticks: 45,
                requires: { heldItemPathContains: "hammer" },
                animation: "hammer_spin_begin",
                stages: [
                    { at: 15, "do": [
                        { type: "thematic:item_clip", controller: "Hammer", clip: "twirl" },
                        { type: "thematic:animation", animation: "hammer_spin_loop" },
                    ] },
                    { at: 45, "do": [{ type: "thematic:sound", sound: "minecraft:entity.experience_orb.pickup", pitch: 1.2 }] },
                    { at: "launch", "do": [{ type: "thematic:sound", sound: "minecraft:item.trident.riptide_3" }] },
                    { at: "launch", every: 24, "do": [{ type: "thematic:item_clip", controller: "Hammer", clip: "fly" }] },
                ],
            },
        },
        glide: { when: { sneaking: false } },
    });
});
