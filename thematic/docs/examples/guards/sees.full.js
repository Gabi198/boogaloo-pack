// data/<ns>/ability/<any folders>/<id>.js (file name = id). sees and hunted_by are asked of the wearer about "target" or "attacker"; sees means an unblocked eye-to-eye view,
// hunted_by means a mob whose attack target is the wearer.
component(component => {
    component.on("tick", { every: 1 }, scan => {
        scan.targets("around", { radius: 16, sort: "distance" }, found => {
            found.when({ huntedBy: "target", not: { sees: "target" } }, hunter => {
                hunter.once("pass", nearest => {
                    nearest.ping(1);
                    nearest.sound("minecraft:block.amethyst_block.chime", { heardBy: "wearer" });
                });
            });
        });
    });
    component.on("damaged", { not: { sees: "attacker" } }, blindside => {
        blindside.selfEffect("minecraft:resistance", { duration: 1 });
    });
});
