// data/<ns>/ability/<any folders>/<id>.js (file name = id). attributes: a passive that slows the wearer by a fifth; uuid is the modifier's own, never reuse one.
component(component => {
    component.cooldown();
    component.traits({
        attributes: [{ attribute: "minecraft:generic.movement_speed", amount: -0.2, operation: "multiply_total",
            uuid: "b2f4c7a1-3d8e-4f52-9c1a-7e6b5d4c3a29" }]
    });
});
