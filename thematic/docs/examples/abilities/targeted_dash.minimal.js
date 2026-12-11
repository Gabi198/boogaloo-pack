// Dash at one victim: markTarget stores it and the wearer's client drives them at it (movement charge toward "marked").
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { pick: "nearest" }, target => target.markTarget());
        press.then("dash");
    });

    component.phase("dash", phase => {
        phase.lasts(1);
        phase.traits({ movement: { charge: { speed: 1.8, toward: "marked" } } });
    });
});
