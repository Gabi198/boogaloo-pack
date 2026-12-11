// Fire ring: bites everyone inside each second; melee from inside it (attackerWithin) lands at 3/4 damage, ranged hits in full.
component(component => {
    component.cooldown();
    component.press(press => press.then("ring"));

    component.phase("ring", phase => {
        phase.lasts("duration");
        phase.damageTaken({ times: 0.75, when: { attackerWithin: tuned("radius"), melee: true } });
        phase.every(1, every => {
            every.targets("around", { within: tuned("radius") }, target => {
                target.damage();
                target.ignite({ seconds: 4, exact: true });
            });
        });
    });
});
