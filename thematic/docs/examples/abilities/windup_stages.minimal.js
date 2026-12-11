// Wound-up flight: fast flight waits for a one-second sprint and a chime at tick 20 (a wind-up stage holding action objects).
component(component => {
    component.cooldown();
    component.traits({
        flight: {
            windup: {
                ticks: 20,
                stages: [
                    { at: 20, "do": [{ type: "thematic:sound", sound: "minecraft:entity.experience_orb.pickup" }] },
                ],
            },
        },
    });
});
