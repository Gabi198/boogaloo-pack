// data/<ns>/ability/<any folders>/<id>.js (file name = id). run_speed_at_least: the least the speed dial may read (the raise/lower keys' speed bar, not the current velocity);
// non-speedsters read 0. Inside target it asks the target.
component(component => {
    component.cooldown();
    component.requires({ runSpeedAtLeast: 1 });
    component.press(press => {
        press.targets("around", { radius: 6 }, target => {
            target.damage();
            target.when({ target: { runSpeedAtLeast: 5 } }, runner => runner.effect("minecraft:slowness", { duration: 3 }));
        });
    });
});
