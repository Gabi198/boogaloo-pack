// Transformation: while no other move runs (kitIdle), swap the suit for its paired variant, keeping NBT; copySuit borrows a suit temporarily.
component(component => {
    component.cooldown();

    component.press(press => {
        press.when({ kitIdle: true }, idle => {
            idle.swapSuit({ pair: ["jason_blood", "etrigan"], keepNbt: true, rememberVariant: true });
            idle.sound("minecraft:entity.generic.explode");
        });
    });
});
