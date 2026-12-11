// data/<ns>/ability/<any folders>/<id>.js (file name = id). hand_stack: hand (main, off, either), trait (one or a list, any), nbt (keys the stack must all carry).
// Inside target it asks the target's hands.
component(component => {
    component.cooldown();
    component.requires({ handStack: { hand: "off", trait: ["grapple_gun"], nbt: ["entity", "target"] } });
    component.press(press => {
        press.targets("around", { radius: 5 }, target => {
            target.when({ target: { handStack: { trait: "shield" } } },
                guarded => guarded.effect("minecraft:slowness", { duration: 2 }),
                open => open.knockback({ strength: 1.5, direction: "look" }));
        });
    });
});
