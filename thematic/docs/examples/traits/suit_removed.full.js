// data/<ns>/ability/<any folders>/<id>.js (file name = id). suit_removed fires on the server when the suit comes off or is swapped for another (not for changes within one suit);
// use it to undo what the move kept on the wearer, since its ticks stop with the suit.
component(component => {
    component.cooldown();
    component.wheelSwitch("night_vision", { name: "Night Vision", icon: "minecraft:glowstone", on: true });
    component.on("tick", { every: 1 }, tick => {
        tick.when({ switchOn: "night_vision" },
            on => on.selfEffect("minecraft:night_vision", { duration: 15, showParticles: false, showIcon: false }),
            off => off.removeEffect("minecraft:night_vision"));
    });
    component.on("suit_removed", removed => {
        removed.removeEffect("minecraft:night_vision");
        removed.setFlag("night_vision_on", { value: false });
    });
});
