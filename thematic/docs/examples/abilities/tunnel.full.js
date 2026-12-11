// Deep phase: 6s of walking through blocks held to a floor, ended only by blocked_by blocks; smoke marks the wearer.
component(component => {
    component.cooldown();
    component.press(press => press.then("phasing"));

    component.phase("phasing", phase => {
        phase.lasts(6);
        phase.traits({ movement: { tunnel: { floor: 3, blockedBy: ["minecraft:bedrock", "minecraft:barrier", "minecraft:reinforced_deepslate"] } } });
        phase.every(0.5, every => {
            every.particles("minecraft:large_smoke", { count: 4, spread: [0.3, 0.8, 0.3], speed: 0.01 });
        });
    });
});
