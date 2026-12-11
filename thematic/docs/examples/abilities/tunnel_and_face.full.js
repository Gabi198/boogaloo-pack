// Excavator: a 3x3 face is dug a block deeper each second along the heading (advance, orient: "heading"), as a shaft or corridor.
component(component => {
    component.cooldown();
    component.press(press => press.then("dig"));

    component.phase("dig", phase => {
        phase.lasts(5);
        phase.every({ seconds: 1 }, every => {
            every.breakPattern("plane", { at: "look", reach: 4, orient: "heading", radius: 1, advance: true });
        });
    });
});
