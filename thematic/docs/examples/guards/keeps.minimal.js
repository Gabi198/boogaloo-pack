// data/<ns>/ability/<any folders>/<id>.js (file name = id). keeps: a press fires a grapple arrow and keeps it; while it is out, the next press cuts it.
component(component => {
    component.cooldown();
    component.press(press => {
        press.when({ keeps: "grapple_entity" }, cut => cut.dropKept("grapple_entity"), fire => {
            fire.projectile({ body: "arrow", arrow: "thematic:arrow_grapple", speed: 3, keepAs: "grapple_entity" });
        });
    });
});
