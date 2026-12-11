// data/<ns>/ability/<any folders>/<id>.js (file name = id). findBlock with all: true sweeps every match; placeBlocks at groundBelow puts
// water under the wearer, removed after 3 seconds.
component(component => {
    component.cooldown();

    component.press(press => {
        press.findBlock("#thematic:quarry_ores", { at: "look", reach: 5, radius: 4, all: true }, ore => {
            ore.particles("minecraft:glow", { count: 3, spread: 0.3, speed: 0 });
        });
        press.placeBlocks("minecraft:water", { at: { groundBelow: 4 }, replace: "air", lifespan: 3 });
    });
});
