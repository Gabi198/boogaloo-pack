// data/<ns>/ability/<any folders>/<id>.js (file name = id). carries: usable only while the wearer has TNT anywhere on them.
component(component => {
    component.cooldown();
    component.requires({ carries: "minecraft:tnt" }, { message: "message.thematic.no_tnt", color: "red" });
    component.press(press => press.sound("minecraft:entity.tnt.primed"));
});
