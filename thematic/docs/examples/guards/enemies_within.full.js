// data/<ns>/ability/<any folders>/<id>.js (file name = id). enemies_within takes a radius or { radius, filter }; the filter is any targets() search field
// (not do, else, required, once, remember, radius). It only searches; nothing is hit or marked.
component(component => {
    component.cooldown();
    component.press(press => press.then("dashing"));
    component.phase("dashing", phase => {
        phase.lasts(1.5);
        phase.until({ enemiesWithin: { radius: 3, filter: { entity: "#minecraft:raiders", lineOfSight: true } } }, "cooldown", hit => {
            hit.targets("around", { radius: 3, entity: "#minecraft:raiders", lineOfSight: true }, target => target.damage());
        });
    });
});
