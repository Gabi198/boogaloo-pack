// data/<ns>/ability/<any folders>/<id>.js (file name = id). weak_to: a green glow that only sickens those weak to kryptonite.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { radius: 5 }, target => {
            target.when({ target: { weakTo: "kryptonite" } }, weak => weak.effect("minecraft:nausea", { duration: 4 }));
        });
    });
});
