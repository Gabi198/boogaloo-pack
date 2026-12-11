// Fire wall across the heading where the wearer stood (line across "heading"), each column dropped onto footing, gone after the tuned duration.
component(component => {
    component.cooldown();

    component.press(press => {
        press.markSpot("wall_start", { anchor: "feet" });
        press.placeFire({
            at: "spot", face: false, line: { across: "heading", halfWidth: expr("max(1, radius / 2.4)") },
            footing: "search", block: "minecraft:soul_fire", lasts: tuned("duration")
        });
    });
});
