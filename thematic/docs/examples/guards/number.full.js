// data/<ns>/ability/<any folders>/<id>.js (file name = id). number: of is any worked-out number (input, expr, tuned, "$name"); every bound given (atLeast, below, equals) must hold.
// who: "target" reads the aimed-at body's inputs.
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { radius: 6 }, target => {
            target.damage({ store: "hit" });
            target.store("soaked", { value: { stored: "hit" }, mode: "add" });
        });
        press.when({ number: { of: "$soaked", atLeast: 5 } }, strong => strong.selfEffect("minecraft:strength", { duration: 10 }));
        press.when({ number: { of: "$soaked", atLeast: 10 } }, healed => healed.selfEffect("minecraft:regeneration", { duration: 10 }));
        press.targets("around", { radius: 6 }, target => {
            target.when({ number: { of: { expr: "motion_y" }, below: -0.3, who: "target" } }, falling => {
                falling.effect("minecraft:levitation", { duration: 1 });
            });
        });
    });
});
