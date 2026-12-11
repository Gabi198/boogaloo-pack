// Guard that only turns melee blows (damageTaken when); with no when it answers every hit.
component(component => {
    component.cooldown();
    component.press(press => press.then("guarding"));

    component.phase("guarding", phase => {
        phase.lasts("duration");
        phase.damageTaken({ times: 0.75, when: { melee: true } });
    });
});
