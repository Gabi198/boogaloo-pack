// Four drowned thrown from the eyes and owned for the tuned duration: attributes, Pehkui scales, lasts; then a jet reading its options.
component(component => {
    component.cooldown();

    component.press(press => {
        press.summon("minecraft:drowned", {
            count: 4,
            offsets: [[0, 1.62, 0]],
            velocity: { along: "look", speed: 2 },
            lasts: tuned("duration"),
            owner: true,
            neverTargetOwner: true,
            assistOwner: true,
            defendOwner: true,
            gear: [{ slot: "head", item: "minecraft:chainmail_helmet" }],
            attributes: [
                { attribute: "minecraft:generic.attack_damage", amount: tuned("amplifier") },
                { attribute: "minecraft:generic.armor", amount: tuned("damage") },
                { attribute: "minecraft:generic.max_health", amount: tuned("duration") },
            ],
            scales: { base: 1.75, defense: 8, attack: 2, reach: 2.25, falling: 0 },
        });
        press.summon("thematic:jet_construct_entity", {
            target: "locked",
            damage: tuned("damage"),
            options: { missiles: 6, trail: "minecraft:flame", delay: tuned("duration") },
        });
    });
});
