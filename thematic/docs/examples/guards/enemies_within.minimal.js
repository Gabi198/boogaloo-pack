// data/<ns>/ability/<any folders>/<id>.js (file name = id). enemies_within: a dash that stops, and strikes, when someone hittable is within two blocks.
component(component => {
    component.cooldown();
    component.press(press => press.then("dashing"));
    component.phase("dashing", phase => {
        phase.lasts(1);
        phase.until({ enemiesWithin: 2 }, "cooldown", hit => {
            hit.targets("around", { radius: 2 }, target => target.damage());
        });
    });
});
