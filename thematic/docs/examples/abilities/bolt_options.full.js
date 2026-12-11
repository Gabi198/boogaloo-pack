// Boomerang orb: strikes up to three bodies going out, returns home on range or a wall (on_block), rings when caught (on_return).
component(component => {
    component.cooldown();

    component.press(press => {
        press.projectile({
            speed: 1.2,
            directHit: "none",
            pierce: { max: 3 },
            "return": { afterTicks: -1, maxDistance: 12, onBlock: true, noclip: true, speed: 1.2 },
            onReturn: [{ type: "thematic:vfx", id: "thematic:pyre_ring", radius: 1, duration: 0.5 }],
        }, hit => {
            hit.damage();
        }, block => {
            block.vfx("thematic:pyre_scorch", { radius: 1.5 });
        });
    });
});
