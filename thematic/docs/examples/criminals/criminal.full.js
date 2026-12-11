// data/<ns>/criminals/<file>.js. A crew file: one look and stats, many ids, one per role; each id also registers <id>_spawn_egg.
// Roles are presets in data/thematic/content_prefabs/criminal_roles.js (criminal_unarmed, criminal_knife, criminal_pistol...).
const crew = { model: "night_warden_goon", health: 60, armor: 12, damage_multiplier: 1.2, speed_multiplier: 1, egg: "#2b2b2b" };

// The unarmed one spawns naturally in the overworld, in groups of one to three.
criminal("night_warden_goon", "thematic:criminal", c => c.use("thematic:criminal_unarmed", {
    model: crew.model, health: crew.health, armor: crew.armor, damage_multiplier: crew.damage_multiplier,
    speed_multiplier: crew.speed_multiplier, egg: crew.egg, weight: 1, group_min: 1, group_max: 3
}));

["pistol", "shotgun", "knife"].forEach(role => {
    criminal("night_warden_goon_" + role, "thematic:criminal", c => c.use("thematic:criminal_" + role, crew));
});

// Written out by hand: every field a criminal takes.
criminal("night_warden_marksman", "thematic:criminal", c => {
    c.set({
        look: { model: crew.model, renderer: "gunner", scale: 1.1 },
        stats: { health: 80, armor: 15, damage_multiplier: 1.3, speed_multiplier: 0.95 },
        morale: { break_chance: 0.5 },
        chase: { near: 0.5, far: 1.0, far_distance: 16 },
        gunner: {
            range: 40, arm_raise_ticks: 20, first_volley_sighting_ticks: 15, cooldown_ticks: 100, volleys_before_retreat: 2,
            between_volley_cooldown_ticks: 10, between_volley_aim_ticks: 6, pellets: 1, pellet_damage: 2.5, pellet_speed: 6,
            pellet_spread: 0.01, min_engagement_distance: 16, reaction_ticks: 20, seek_cover: false, strafe: false, hold_position: true,
            guns: [{ item: "thematic:m4a1", weight: 3, sound: "thematic:m4a1" }, { item: "thematic:desert_eagle", sound: "thematic:glock17" }],
            fire: { form: "bullets", round: "thematic:bullet", volume: 0.5, pitch: 1.2, pitch_jitter: 0.1 }
        },
        spawn: { egg: { primary: "#2b2b2b", secondary: "#335533" } }
    });
    // A landed swing also slows the victim.
    c.onMeleeHit(hit => hit.effect("minecraft:slowness", { duration: 2, amplifier: 1 }));
});
