// Calls three lightning bolts around each target; hits are credited to the wearer. at: "spot" and scale: "huge" vary it.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", target => {
            target.lightning({ at: "target", count: 3, radius: 1.5, every: 0.2, damage: tuned("damage"), stun: true });
        });
    });
});
