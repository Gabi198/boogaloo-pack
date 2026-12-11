// data/<ns>/ability/<any folders>/<id>.js (file name = id). carries takes an item id, "#ns:tag", a list (any) or { item, tag }; every slot counts.
// Inside target it asks the target.
component(component => {
    component.cooldown();
    component.press(press => {
        press.when({ not: { carries: { item: ["thematic:batarang"] } } }, none => {
            none.give("thematic:batarang", { count: 4 });
        });
        press.targets("around", { radius: 4 }, target => {
            target.when({ target: { carries: { tag: "minecraft:arrows" } } }, archer => {
                archer.effect("minecraft:slowness", { duration: 2 });
            });
        });
    });
});
