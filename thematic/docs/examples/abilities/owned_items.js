// Hands out items with give: a permanent stack (permanent) and a timed off-hand spyglass; other options: tie, rounds, gun, tint, nbt, named.
component(component => {
    component.cooldown();

    component.press(press => {
        press.give("minecraft:emerald", { count: 3, named: true, permanent: true, required: true });
        press.give("minecraft:spyglass", { slot: "offhand", lasts: 10 });
    });
});
