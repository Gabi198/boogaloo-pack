// Ember step: the wearer's client drives them a short lunge along their heading (movement lunge); walls shorten it.
component(component => {
    component.cooldown();
    component.press(press => press.then("step"));

    component.phase("step", phase => {
        phase.lasts(0.25);
        phase.traits({ movement: { lunge: { ticks: 5, distance: 4.5 } } });
    });
});
