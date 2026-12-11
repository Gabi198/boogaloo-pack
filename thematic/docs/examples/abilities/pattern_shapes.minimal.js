// Grenade rain laid out on a spiral pattern round the wearer, each thrown at the ground and going off where it lands.
component(component => {
    component.cooldown();

    component.press(press => {
        press.projectile({
            body: "thrown",
            throwable: "grenade",
            byDefinition: true,
            count: 12,
            speed: 1.2,
            explodeOnImpact: true,
            pattern: { shape: "spiral", turns: 1.5, radius: 8, height: 15, jitter: 1 },
        });
    });
});
