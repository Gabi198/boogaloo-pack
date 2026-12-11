// Stumble: hurts everyone nearby and nudges them sideways only where they fit (teleport nudge, if_fits).
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { radius: 3 }, target => {
            target.damage();
            target.teleport("nudge");
        });
    });
});
