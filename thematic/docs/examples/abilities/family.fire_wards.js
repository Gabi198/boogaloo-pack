// Family: several abilities from one file via ordinary loops; each component(id, ...) names its own id.
// registry(name), tag(registry, id) and data(kind) (e.g. corps()) read game lists; ability(id, type, options) makes a built-in type.
// One passive ward per fire damage type in the minecraft:is_fire tag.
tag("damage_type", "minecraft:is_fire").forEach(type => {
    component(`fire_ward_${type.replace(":", "_")}`, ward => {
        ward.cooldown();
        ward.on("damaged", { source: type }, reaction => reaction.cancelEvent());
    });
});

// One night beam per Lantern corps, each its own copy of the built-in beam under a corps-prefixed id.
corps().forEach(corp => ability(`${corp.prefix}_night_beam`, "thematic:power_i_beam"));
