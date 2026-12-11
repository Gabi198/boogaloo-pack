// data/<ns>/ability/<any folders>/<id>.js (file name = id). attacker asks a guard of whoever threw the hit (heldTrait, within, weakTo, carries...);
// it fails if nothing living threw it. attacker is the reaction's own guard, so one reaction covers both blows via any.
// share one reaction through any.
component(component => {
    component.cooldown();
    component.on("damaged", {
        any: [
            { attacker: { heldTrait: "kryptonite" } },
            { attacker: { emptyHand: "main", has: "kryptonite_knuckles", within: 4 } }
        ],
        chance: 0.2
    }, hit => {
        hit.selfEffect("minecraft:weakness", { duration: 2, amplifier: 2 });
        hit.selfEffect("minecraft:slowness", { duration: 2, amplifier: 1 });
    });
});
