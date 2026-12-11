// data/<ns>/ability/<any folders>/<id>.js (file name = id). run_speed_at_least: usable only with the speed dial at 1 or more.
component(component => {
    component.cooldown();
    component.requires({ runSpeedAtLeast: 1 });
    component.press(press => press.sound("minecraft:entity.lightning_bolt.thunder"));
});
