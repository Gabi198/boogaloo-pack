// Charged Breath: a heat-gauge breath with three recharging charges; the gauge limits one breath, charges limit how many.
// Parts compose without knowing each other. Copy to data/<ns>/ability/<id>.js; the file name is the id.

component(component => {
    component.charges(3, { recharge: 5 });
    component.gauge({ max: 3, fill: 1, drain: 2 });
    component.hold(hold => hold.then("breathing"));

    component.phase("breathing", phase => {
        phase.every(0.25, every => {
            every.particles("minecraft:snowflake", { anchor: "eyes", count: 6, spread: [0.2, 0.2, 0.2], speed: 0.3 });
            every.targets("cone", target => {
                target.damage();
                target.effect("minecraft:slowness", { duration: 1, amplifier: 1 });
            });
        });
        // A gauge hold has no cooldown, so release returns to "ready".
        phase.on("release", reaction => reaction.then("ready"));
    });
});
