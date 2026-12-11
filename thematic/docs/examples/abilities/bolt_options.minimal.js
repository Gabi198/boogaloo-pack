// Cinder bolt: pierces everyone not burning (pierce unless) and goes off on the first burning body (max: 1).
component(component => {
    component.cooldown();

    component.press(press => {
        press.projectile({
            speed: 1.1,
            directHit: "none",
            pierce: { unless: { target: { onFire: true } }, max: 1 },
        }, hit => {
            hit.damage();
        });
    });
});
