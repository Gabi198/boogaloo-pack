// Cave-in: rocks fall over random points for 8s; on_land hurts whoever was under and leaves temporary cobblestone.
component(component => {
    component.cooldown();
    component.press(press => press.then("storm"));

    component.phase("storm", phase => {
        phase.lasts(8);
        phase.every({ seconds: 0.2 }, every => {
            every.dropBlocks(["minecraft:stone", "minecraft:stone", "minecraft:deepslate", "minecraft:cobblestone", "minecraft:gravel"],
                { radius: tuned("radius"), above: 12 }, landed => {
                    landed.targets("around", { at: "spot", radius: 1.5 }, target => {
                        target.damage();
                    });
                    landed.placeBlocks("minecraft:cobblestone", { at: "hit", replace: "air", lifespan: 5 });
                });
        });
    });
});
