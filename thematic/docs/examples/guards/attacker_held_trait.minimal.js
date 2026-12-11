// data/<ns>/ability/<any folders>/<id>.js (file name = id). attacker with heldTrait: a passive weakened by a kryptonite blade.
component(component => {
    component.cooldown();
    component.on("damaged", { attacker: { heldTrait: "kryptonite" } }, hit => {
        hit.selfEffect("minecraft:weakness", { duration: 2 });
    });
});
