// data/<ns>/ability/<any folders>/<id>.js (file name = id). number: a stomp that only lands after a real fall.
component(component => {
    component.cooldown();
    component.press(press => {
        press.when({ number: { of: { input: "fall_distance" }, atLeast: 4 } }, fell => {
            fell.targets("around", target => target.damage());
        });
    });
});
