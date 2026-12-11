// Hurl: the nearest body is thrown along the look and the first thing it hits is hurt (push on_collide).
component(component => {
    component.cooldown();
    component.press(press => {
        press.targets("around", { pick: "nearest" }, target => {
            target.push("target", { direction: "look", strength: 2.2, lift: 0.4, mode: "set" }, collided => {
                collided.damage();
            });
        });
    });
});
