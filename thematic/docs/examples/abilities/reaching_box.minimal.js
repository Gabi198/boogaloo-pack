// A box of { across, below, above } grows the hitbox that far each way; across defaults to the radius, below and above to across.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", { box: { across: 3, below: 9, above: 1 } }, target => {
            target.damage();
        });
    });
});
