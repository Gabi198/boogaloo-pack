// A move with a health price: damage with who: "self", magic credited to the wearer unless source says otherwise.
component(component => {
    component.cooldown();

    component.press(press => {
        press.damage({ who: "self", damage: 1 });
    });
});
