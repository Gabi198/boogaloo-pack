// A power that lasts: the press opens a phase that acts every second until it ends; id = file name.
// lasts("duration") is retuned in ability_stats/my_pack.json; every(1, ...) fires every 20 ticks.

component(component => {
    component.cooldown();

    component.press(press => {
        press.sound("minecraft:entity.lightning_bolt.thunder", { volume: 0.4, pitch: 1.6 });
        press.then("charged");
    });

    component.phase("charged", phase => {
        phase.lasts("duration");
        phase.every(1, every => {
            every.areaEffect("minecraft:slowness");
            every.particles("minecraft:electric_spark", { count: 16, spread: 1.2 });
        });
        phase.onExit(exit => {
            exit.sound("minecraft:block.beacon.deactivate");
        });
    });
});
