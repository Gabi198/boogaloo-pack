// A scripted ability (component); file name = id. The body runs ONCE at pack load and builds the component, so wait() moves a cursor, not time.
// Omitted numbers come from this id's row in ability_stats/my_pack.json. All methods: DOCS/thematic.d.ts (jsconfig.json gives VS Code typing).

component(component => {
    component.cooldown();

    component.press(press => {
        // Plant the player so the kick lands where they aimed.
        press.selfEffect("minecraft:slowness", { duration: 0.3, amplifier: 100 });
        press.animation("kick_drop");

        press.wait(0.25);

        // Contact frame: crack, then hit and throw everyone around.
        press.sound("minecraft:entity.player.attack.crit");
        press.targets("around", target => {
            target.damage();
        });
        press.areaLaunch({ strength: 2.0 });
    });
});
