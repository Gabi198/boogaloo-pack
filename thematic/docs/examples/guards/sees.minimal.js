// data/<ns>/ability/<any folders>/<id>.js (file name = id). sees: only those within six blocks the wearer has a clear line of sight to are struck.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { radius: 6 }, found => {
            found.when({ sees: "target" }, seen => seen.damage());
        });
    });
});
