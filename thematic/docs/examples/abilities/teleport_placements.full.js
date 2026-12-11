// Void pearl (swap on a body, impact on a block) and a shadow step behind the lock-on target, then markSpot on the looked-at block.
component(component => {
    component.cooldown();
    component.press(press => {
        press.projectile({ speed: 2 }, hit => {
            hit.teleport("swap");
        }, block => {
            block.teleport("impact", missed => {
                missed.sound("minecraft:entity.enderman.teleport", { volume: 0.6, pitch: 0.55 });
            });
        });
        press.targets("locked", target => {
            target.teleport("behind_target", { safe: true, distance: 8, min: 2, step: 2, rise: 0.5 });
            target.lookAt();
            target.teleport("clear_spot", { bearing: "toward_owner", reach: 2 });
        });
        press.markSpot("landing", { along: "block_top", reach: 75, above: 0.25 });
    });
});
