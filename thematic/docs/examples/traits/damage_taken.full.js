// data/<ns>/ability/<any folders>/<id>.js (file name = id). damage_taken { times }: share of each hit on the wearer that lands (under 1 soaks, over 1 adds); held while active.
// Several multiply, with each other and with a phase's own damage_taken.
component(component => {
    component.cooldown();
    component.traits({
        damageTaken: { times: 0.75 },
        attributes: [{ attribute: "minecraft:generic.movement_speed", amount: -0.2, operation: "multiply_total",
            uuid: "b2f4c7a1-3d8e-4f52-9c1a-7e6b5d4c3a29" }]
    });
});
