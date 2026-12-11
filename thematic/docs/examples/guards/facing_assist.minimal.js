// data/<ns>/ability/<any folders>/<id>.js (file name = id). facing with assist: counter only a blow from someone in view (hitbox grown 0.35, within 4).
component(component => {
    component.cooldown();
    component.press(press => press.then("watching"));
    component.phase("watching", phase => {
        phase.lasts(1.5);
        phase.on("damaged", { melee: true, facing: { toward: "attacker", within: 60, assist: 0.35, range: 4 } }, counter => {
            counter.cancelEvent();
            counter.then("cooldown");
        });
    });
});
