// data/<ns>/ability/<any folders>/<id>.js (file name = id). facing: { toward, within, assist, range }. toward "wearer" (inside target) or "target"/"attacker" (of the wearer);
// assist and range (blocks, or { tuned }) measure the look against the other's hitbox grown by assist; they need toward target/attacker.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("look", { range: 8 }, target => {
            target.when({ target: { facing: { toward: "wearer", within: 75 } } }, entranced => {
                entranced.effect("minecraft:slowness", { duration: 3, amplifier: 4 });
            });
        });
        press.then("watching");
    });
    component.phase("watching", phase => {
        phase.lasts(1.5);
        phase.on("damaged", { melee: true, facing: { toward: "attacker", within: 60, assist: 0.35, range: { tuned: "radius" } } }, counter => {
            counter.cancelEvent();
            counter.targets("attacker", target => target.damage());
            counter.then("cooldown");
        });
    });
});
