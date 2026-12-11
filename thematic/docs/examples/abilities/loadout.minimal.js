// Belt: an inventory kept as a loadout beside the hotbar, and a press that steps the selection along it.
component(component => {
    component.cooldown();
    component.loadout({ inventory: "gadgets" });
    component.press(press => press.loadoutCycle("gadgets"));
});
