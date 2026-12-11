// ignite with only maxSeconds sets nothing alight; it cuts each burn down to at most two seconds.
component(component => {
    component.cooldown();

    component.press(press => {
        press.targets("around", target => {
            target.ignite({ maxSeconds: 2 });
        });
    });
});
