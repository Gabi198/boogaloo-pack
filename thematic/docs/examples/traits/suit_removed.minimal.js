// data/<ns>/ability/<any folders>/<id>.js (file name = id). suit_removed: what a passive kept on the wearer comes off with the suit.
component(component => {
    component.cooldown();
    component.on("tick", { every: 1 }, tick => tick.selfEffect("minecraft:night_vision", { duration: 15, showIcon: false }));
    component.on("suit_removed", removed => removed.removeEffect("minecraft:night_vision"));
});
