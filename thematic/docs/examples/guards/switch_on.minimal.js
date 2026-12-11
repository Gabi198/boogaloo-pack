// data/<ns>/ability/<any folders>/<id>.js (file name = id). switch_on: night vision stays on while the wheel switch is on.
component(component => {
    component.cooldown();
    component.wheelSwitch("night_vision", { name: "Night Vision", icon: "minecraft:glowstone", on: true });
    component.on("tick", { every: 1 }, tick => {
        tick.when({ switchOn: "night_vision" },
            on => on.selfEffect("minecraft:night_vision", { duration: 15, showParticles: false, showIcon: false }),
            off => off.removeEffect("minecraft:night_vision"));
    });
});
