// data/<ns>/ability/<any folders>/<id>.js (file name = id). running_kind: holds while a move of that kind on the body's suit is running (inside target, the target's);
// a kind no move answers is never running; equip_item moves hand out items while on.
component(component => {
    component.cooldown();
    component.traits({ requiresTarget: true });
    component.requires({ lockedTarget: true, target: { runningKind: "equip_item" } });
    component.press(press => {
        press.targets("locked", { within: tuned("radius"), required: true }, victim => {
            victim.setActive({ who: "target", kind: "equip_item", on: false, for: tuned("duration"), takeBack: true });
        });
    });
});
