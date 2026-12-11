// Game-supplied numbers in one press: target_fire_ticks, ladderLevel, fireTicks, speedValue, look_pitch and attack feed damage, effect and range.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", target => {
            target.damage({ damage: expr("damage * min(2, 1 + target_fire_ticks / 20 * 0.5)") });
            target.ignite({ maxSeconds: 2 });
            target.effect("minecraft:slowness", { amplifier: ladderLevel(0, 2), duration: fireTicks("wearer", 0.05) });
        });
        press.targets("look", { range: speedValue("current", 0.5) }, target => {
            target.damage({ damage: expr("attack * (1 + sin(look_pitch * pi / 180))") });
        });
    });
});
