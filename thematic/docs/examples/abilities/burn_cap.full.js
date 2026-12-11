// Detonation: damage plus extra for remaining burn time (fireTicks), then an exact 6s ignite capped at the tuned duration.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", { radius: 8 }, target => {
            target.damage({ damage: sum(tuned("damage"), fireTicks("target", 0.025)) });
            target.ignite({ seconds: 6, exact: true, maxSeconds: tuned("duration") });
        });
    });
});
