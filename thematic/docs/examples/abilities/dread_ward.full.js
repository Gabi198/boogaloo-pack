// Resistance passive: keeps a marker effect on the wearer that a status effect's `resisted_by` reads; the strength lives there.
// You supply: effect my_pack:dread_ward (status_effects/dread_ward.minimal.json) and a lang name.
component(component => {
    component.on("tick", { every: 1 }, tick => {
        tick.selfEffect("my_pack:dread_ward", { duration: 3, amplifier: 0, showParticles: false, showIcon: false });
    });
});
