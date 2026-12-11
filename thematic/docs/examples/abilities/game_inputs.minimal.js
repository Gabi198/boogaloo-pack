// A strike for a quarter of the suit's attack stat: input("attack", 0.25), a number only the game knows (see NumberInput).
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("aimed", target => {
            target.damage({ damage: input("attack", 0.25) });
        });
    });
});
