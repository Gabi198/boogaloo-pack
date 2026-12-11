// Dash that lands: marks the nearest target, the client drives the wearer at it, and on arrival it is spun, hurt and the move ends.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { pick: "nearest", required: true }, target => {
            target.markTarget("dash_target");
        });
        press.then("dash");
    });

    component.phase("dash", phase => {
        phase.lasts(3);
        phase.traits({ movement: { charge: { speed: 1.8, toward: "marked", key: "dash_target" } } });
        phase.every(every => {
            every.targets("remembered", { within: 1.25 }, target => {
                target.spin({ degrees: 99.99, ticks: 30 });
                target.damage();
                target.effect("thematic:confusion", { duration: 4.5 });
                target.endAbility();
            });
        });
    });
});
