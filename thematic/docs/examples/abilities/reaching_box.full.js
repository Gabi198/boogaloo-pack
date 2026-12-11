// A strike plus a splash on a column of monsters round the wearer (box), skipping the struck body (except: "struck"); spawnGroups filters types.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("aimed", target => {
            target.damage();
            target.targets("around", { box: { across: tuned("radius"), below: 1, above: 6 }, except: "struck", spawnGroups: ["monster"] },
                bystander => {
                    bystander.damage({ damage: tuned("damage", 0.5) });
                });
        });
    });
});
