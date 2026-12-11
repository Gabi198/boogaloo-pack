// data/<ns>/ability/<any folders>/<id>.js (file name = id). hand_stack: usable only while either hand holds a grapple_gun-trait item.
component(component => {
    component.cooldown();
    component.requires({ handStack: { trait: "grapple_gun" } });
    component.press(press => press.sound("minecraft:entity.player.attack.knockback"));
});
