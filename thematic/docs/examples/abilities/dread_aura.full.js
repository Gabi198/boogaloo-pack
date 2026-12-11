// Presence passive: each second enemies in range gain a dread level; those in combat are weighed down (lift_cut).
// You supply: status effects my_pack:dread and my_pack:dread_weight, a lang name, and a radius row in ability_stats/<pack>.csv.
const DREAD = "my_pack:dread";
const HOLD = 5;      // seconds dread lasts after the latest gain
const MAX = 49;      // highest amplifier (level 50)

component(component => {
    component.on("tick", { every: 1 }, tick => {
        tick.targets("around", { radius: tuned("radius"), round: true, hittable: true }, victim => {
            victim.stackEffect(DREAD, {
                amplifier: 0, amplifierAdd: 1, maxAmplifier: MAX,
                duration: HOLD, add: HOLD, maxDuration: HOLD,
                showParticles: false, showIcon: true,
            });
            victim.when({ target: { inCombatWithin: 4, hasEffect: DREAD } }, held => {
                held.effect("my_pack:dread_weight", { duration: 2, amplifier: 0, showParticles: false, showIcon: false });
            });
        });
    });
});
