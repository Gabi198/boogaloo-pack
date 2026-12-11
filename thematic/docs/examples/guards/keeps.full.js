// data/<ns>/ability/<any folders>/<id>.js (file name = id). keeps takes a store key; it holds while the wearer keeps a live entity under it (keepAs, track), fails once gone.
// dropKept(key) takes it down and forgets it.
component(component => {
    component.cooldown();
    component.press(press => {
        press.projectile({ body: "arrow", arrow: "thematic:arrow_grapple", speed: 3, pickup: "disallowed", keepAs: "harpoon" });
        press.then("out");
    });
    component.phase("out", out => {
        out.hudSuffix(" - OUT");
        out.until({ not: { keeps: "harpoon" } }, "cooldown");
        out.until({ sneaking: true }, "cooldown", reel => {
            reel.push("self", { direction: "look", strength: 1.5 });
            reel.dropKept("harpoon");
        });
    });
});
