// Overcharge: the held weapon counts as having extra Sharpness for the tuned duration, with nothing written to the item.
component(component => {
    component.cooldown();
    component.press(press => press.then("overcharged"));

    component.phase("overcharged", phase => {
        phase.lasts("duration");
        phase.traits({ enchantBonus: { "minecraft:sharpness": "amplifier" } });
    });
});
