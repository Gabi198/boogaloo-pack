// data/<ns>/ability/<any folders>/<id>.js (file name = id). attributes: a list of { attribute, amount, operation (add|multiply_base|multiply_total), uuid }.
// Held while the ability (or phase) is active, and removed within a tick of it ending, however it ends.
component(component => {
    component.cooldown();
    component.press(press => press.then("braced"));
    component.phase("braced", phase => {
        phase.lasts(6);
        phase.traits({
            attributes: [
                { attribute: "minecraft:generic.knockback_resistance", amount: 1, uuid: "0c0d6f6e-6a4f-4d0e-9b4e-2f1a8c7d5e31" },
                { attribute: "minecraft:generic.attack_damage", amount: 0.25, operation: "multiply_base", uuid: "5d1e2b7a-8c3f-4e9a-a1b2-3c4d5e6f7a8b" },
                { attribute: "minecraft:generic.movement_speed", amount: -0.5, operation: "multiply_total", uuid: "9e8d7c6b-5a4f-4e3d-b2c1-a0f9e8d7c6b5" }
            ]
        });
    });
});
