// Swimmer's kit: underwater sprint boost (swim_boost), a double jump per level, and a nine-tick dart along the look on press.
component(component => {
    component.cooldown();
    component.traits({ movement: { swimBoost: { perSpeed: 0.2, vertical: 2 }, doubleJump: { level: { min: 1, max: 3 } } } });
    component.press(press => {
        press.sound("minecraft:item.firecharge.use", { volume: 0.9, pitch: 0.6 });
        press.then("dart");
    });

    component.phase("dart", phase => {
        phase.lasts(0.45);
        phase.traits({ movement: { lunge: { ticks: 9, speed: 0.1, along: "look", keepVertical: false } } });
    });
});
