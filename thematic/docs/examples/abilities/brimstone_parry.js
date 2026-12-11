// Brimstone Parry: a hold key opens a bracing phase that answers the next melee hit with a riposte and ends on release.
// Copy to data/<ns>/ability/<id>.js; the file name is the id.

const CLUBS = ["thematic:billy_club", "thematic:billy_club_staff", "thematic:billy_club_grapple", "thematic:billy_club_nunchuck"];

component(component => {
    component.cooldown();
    component.requires({ any: [{ heldItem: CLUBS }, { heldItemPathContains: "staff" }] });
    // Hold key: going down opens "bracing".
    component.hold(hold => hold.then("bracing"));

    component.phase("bracing", phase => {
        phase.blocksMovement();
        phase.hudSuffix(" - BRACING", "dark_red", "bold");

        // A staff braces with its own clip.
        phase.when({ heldItemPathContains: "staff" },
            branch => branch.animation("staff_block_v2"),
            branch => branch.animation("brimstone_parry"));

        // Smoke and flame on a third of ticks, a soul fire ring twice a second.
        phase.every({ chance: 0.33 }, every => {
            every.particles("minecraft:smoke", { yOffset: 0.1, count: 1, spread: [0.3, 0.05, 0.3], speed: 0.02 });
            every.particles("minecraft:flame", { yOffset: 1.0, count: 1, spread: [0.3, 0.3, 0.3], speed: 0.02 });
        });
        phase.every(0.5, every => {
            every.particleCircle("circle", { particle: "minecraft:soul_fire_flame", height: 0.2, radius: 1.2, count: 10 });
        });

        // Letting go lowers the stance with no cooldown.
        phase.on("release", reaction => {
            reaction.stopAnimation("staff_block_v2");
            reaction.stopAnimation("brimstone_parry");
            reaction.then("ready");
        });

        // A melee hit is refunded and the wearer ends up behind the attacker.
        phase.on("hurt", { melee: true }, reaction => {
            reaction.animation("brimstone_parry_successful");
            reaction.sound("brimstone_parry");
            reaction.heal(fromEvent("amount", 50));
            reaction.particleDome("burst_only", { particle: "minecraft:smoke", radius: 1.5, height: 1.0, count: 20 });
            reaction.sound("minecraft:block.anvil.place", { volume: 1.2, pitch: 1.8 });
            reaction.targets("attacker", target => {
                target.teleport("behind_target", { distance: 1.3, spread: 0.4 });
                target.lookAt();
                target.particles("minecraft:crit", { anchor: "body", count: 15, spread: 0.2, speed: 0.2 });
                target.effect("minecraft:nausea", { amplifier: 1 });
                target.effect("minecraft:slowness", { duration: 3, amplifier: 3 });
            });
            reaction.particleCircle("ground_slam", { particle: "minecraft:flame", height: 2.0, radius: 1.0, count: 40 });
            reaction.particleCircle("unfilled_circle", { particle: "minecraft:large_smoke", height: 1.5, radius: 0.5, count: 30 });
            reaction.sound("minecraft:entity.generic.explode", { volume: 0.6, pitch: 1.4 });
            reaction.sound("minecraft:entity.player.attack.crit", { volume: 1.2, pitch: 0.8 });
            reaction.selfEffect("minecraft:resistance", { duration: 0.75, amplifier: 4 });
            reaction.then("cooldown");
        });
    });
});
