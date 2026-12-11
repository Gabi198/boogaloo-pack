// Crust walker: still lava underfoot crusts to obsidian and melts back after 3s unless changed; only: "still_source".
component(component => {
    component.on("tick", { every: 0.25 }, tick => {
        tick.transformBlock({ "minecraft:lava": "minecraft:obsidian" }, {
            at: "below", shape: "circle", radius: 2, only: "still_source", revertAfter: 3
        });
    });
});
