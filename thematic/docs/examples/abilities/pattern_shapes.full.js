// Three shapes in one press: a rain with yaw_offsets, a hand-written fan of lanes, and an orbit of cards circling the wearer.
component(component => {
    component.cooldown();

    component.press(press => {
        press.projectile({
            count: 2,
            speed: 1.4,
            directHit: "none",
            pattern: { shape: "rain", around: "look", reach: 16, height: 12, radius: 2.5, yawOffsets: [-10, 10] },
        }, hit => {
            hit.damage();
        });
        press.projectile({
            count: 3,
            pattern: { shape: "fan", yawOffsets: [-5, 0, 5] },
        });
        press.projectile({
            count: 16,
            look: { style: "orb", item: "thematic:kinetic_card" },
            orbit: { radius: 2.2, height: 1.5, seconds: 25, step: { radius: 0.15, height: 0.15, speed: 0.02, bob: 0.1, bobSpeed: 0.01 } },
        });
    });
});
