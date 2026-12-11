// data/<ns>/ability/<any folders>/<id>.js (file name = id). from_spot: { key, beyond, within, horizontal } measures blocks from the spot a markSpot stored;
// horizontal: true ignores height; it fails if no spot is stored under key.
component(component => {
    component.cooldown();
    component.press(press => {
        press.markSpot("palm_start", { anchor: "feet" });
        press.then("thrust");
    });
    component.phase("thrust", phase => {
        phase.lasts(0.2);
        phase.until({ fromSpot: { key: "palm_start", beyond: 0.3, horizontal: true } }, "window");
    });
    component.phase("window", phase => {
        phase.lasts(3);
        phase.until({ fromSpot: { key: "palm_start", beyond: 12 } }, "cooldown");
        phase.on("attack", hit => {
            hit.targets("victim", target => target.damage());
            hit.then("cooldown");
        });
    });
});
