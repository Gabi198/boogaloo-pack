// data/<ns>/ability/<any folders>/<id>.js (file name = id). running_kind: works only on a locked target with an equip_item move switched on.
component(component => {
    component.cooldown();
    component.requires({ lockedTarget: true, target: { runningKind: "equip_item" } });
    component.press(press => press.sound("minecraft:entity.item.pickup"));
});
