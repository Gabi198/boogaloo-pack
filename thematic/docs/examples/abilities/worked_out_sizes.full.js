// data/<ns>/ability/<any folders>/<id>.js (file name = id). A flurry whose beat, box and cone are worked-out numbers: expr(...), tuned(...), $stored.
component(component => {
    component.cooldown();
    component.press(press => press.then("flurry"));

    component.phase("flurry", phase => {
        phase.lasts(3);
        phase.every({ seconds: expr("max(0.25, 1 - state_ticks * 0.0125)") }, every => {
            every.targets("around", { box: [tuned("radius"), tuned("radius", 0.5), tuned("radius")], arc: expr("min(90, 30 + state_ticks)") },
                target => {
                    target.damage({ damage: tuned("damage", 0.5) });
                });
        });
    });
});
