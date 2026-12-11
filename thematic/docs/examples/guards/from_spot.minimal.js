// data/<ns>/ability/<any folders>/<id>.js (file name = id). from_spot: a lunge that lands only if it carried the wearer over two blocks from the press.
component(component => {
    component.cooldown();
    component.press(press => {
        press.markSpot("lunge_start", { anchor: "feet" });
        press.then("lunging");
    });
    component.phase("lunging", phase => {
        phase.lasts(0.5);
        phase.until({ fromSpot: { key: "lunge_start", beyond: 2 } }, "cooldown", far => {
            far.targets("around", { radius: 2 }, target => target.damage());
        });
    });
});
