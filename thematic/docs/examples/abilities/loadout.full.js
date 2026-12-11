// Two moves over one quiver (family file): a select key steps a loadout, a use key fires the selected item; roster makes a fixed kit.
component("example_quiver_select", component => {
    component.cooldown();
    component.traits({ stunImmune: true });
    component.loadout({ inventory: "quiver", size: 36, display: true });
    component.press(press => {
        press.loadoutCycle("quiver");
        press.then("cooldown", { seconds: 0.25 });
    });
});

component("example_quiver_use", component => {
    component.cooldown();
    component.traits({ stunImmune: true });
    component.wheelSwitch("auto_swap", { name: "Auto Swap", on: true });
    component.press(press => {
        press.loadoutUse("quiver", { autoSwap: "auto_swap" });
        press.then("ready");
    });
});
