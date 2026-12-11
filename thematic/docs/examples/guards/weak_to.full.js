// data/<ns>/ability/<any folders>/<id>.js (file name = id). weak_to: an element name or { element, who }; a body is weak via a weakness move, an affinity trait or the
// weak_to wearer trait. who: "target" asks the aimed-at body; default the wearer.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { radius: 5 }, target => {
            target.when({ weakTo: { element: "kryptonite", who: "target" } }, weak => {
                weak.effect("minecraft:nausea", { duration: 4 });
                weak.effect("minecraft:weakness", { duration: 6, amplifier: 1 });
            });
        });
        press.when({ weakTo: "kryptonite" }, self => self.selfEffect("minecraft:poison", { duration: 2 }));
    });
});
