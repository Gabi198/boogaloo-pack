// data/<ns>/ability/<any folders>/<id>.js (file name = id). switch_on: a switch id asks this ability's own wheelSwitch; { id, ability } asks another ability's.
// A switch the suit lacks is off.
component(component => {
    component.cooldown();
    component.wheelSwitch("hero_of_the_village", { name: "Hero Of The Village", icon: "minecraft:emerald", on: true });
    component.on("tick", { every: 1 }, tick => {
        tick.when({ switchOn: "hero_of_the_village", any: [{ switchOn: { id: "glow", ability: "solar_glare" } }] },
            on => on.selfEffect("minecraft:hero_of_the_village", { duration: 15, showParticles: false, showIcon: false }),
            off => off.removeEffect("minecraft:hero_of_the_village"));
    });
});
