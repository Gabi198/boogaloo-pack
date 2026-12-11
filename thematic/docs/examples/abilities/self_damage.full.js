// Snare: three bites a quarter-second apart using ignore_iframes, with the wearer paying a point of health (source: "player_attack").
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", { radius: 3 }, target => {
            target.damage({ damage: tuned("damage", 0.5), ignoreIframes: true, source: "player_attack" });
        });
        press.damage({ who: "self", damage: 1, source: "player_attack" });
        press.wait(0.25);
        press.targets("around", { radius: 3 }, target => {
            target.damage({ damage: tuned("damage", 0.5), ignoreIframes: true, source: "player_attack" });
        });
        press.wait(0.25);
        press.targets("around", { radius: 3 }, target => {
            target.damage({ damage: tuned("damage", 0.5), ignoreIframes: true, source: "player_attack" });
        });
    });
});
