// data/<ns>/ability/<any folders>/<id>.js (file name = id). A swipe whose arc is a worked-out number (expr), read each time it runs.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", { arc: expr("30 + gauge * 0.5") }, target => {
            target.damage();
        });
    });
});
