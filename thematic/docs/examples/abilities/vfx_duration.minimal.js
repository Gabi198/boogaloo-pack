// Nova: a preset ring held longer with duration: seconds in place of the preset's own ticks.
component(component => {
    component.cooldown();

    component.press(press => {
        press.vfx("thematic:pyre_ring", { radius: tuned("radius"), duration: 1.2 });
    });
});
