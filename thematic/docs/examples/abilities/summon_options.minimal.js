// A display-only lit charge that goes off where it lands after 1.5s (damage, radius, block breaking, shockwave).
component(component => {
    component.cooldown();

    component.press(press => {
        press.summon("minecraft:tnt", { display: true, lasts: 2 }, charge => {
            charge.after(1.5, later => {
                later.action("thematic:thematic_explosion", { at: "summoned", breakBlocks: true, shockwave: true, shockwaveDamage: 1 });
            });
        });
    });
});
