// Mace overcharge: Sharpness at the tuned amplifier and a laddered Knockback while a mace is held; a level is a number, {min, max}, "amplifier" or an expression.
component(component => {
    component.cooldown();
    component.press(press => press.then("overcharged"));

    component.phase("overcharged", phase => {
        phase.lasts("duration");
        phase.traits({
            enchantBonus: {
                "minecraft:sharpness": tuned("amplifier"),
                "minecraft:knockback": expr("level(1, 3)"),
                item: "main_hand",
                when: { heldItemPathContains: "mace" }
            }
        });
    });
});
