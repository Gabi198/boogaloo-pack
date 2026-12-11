// data/<ns>/ability/<any folders>/<id>.js (file name = id). affinity: { kind (weakness|resistance), element, level }; level 1-3 (16%, 33%, 50%) or a name:
// vulnerable/damaging/deadly for weakness, mild/normal/strong for resistance. The weakTo guard and tooltips see it.
component(component => {
    component.cooldown();
    component.traits({ affinity: { kind: "weakness", element: "kryptonite", level: "deadly" } });
    component.on("damaged", { attacker: { heldTrait: "kryptonite" } }, hit => {
        hit.selfEffect("minecraft:weakness", { duration: 2 });
    });
});
