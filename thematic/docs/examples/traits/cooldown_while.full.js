// data/<ns>/ability/<any folders>/<id>.js (file name = id). cooldown({ while }): a guard of the wearer asked each tick the cooldown would count; on fail it stands still.
// It only pauses counting; from, steady and persistent still apply.
component(component => {
    component.cooldown({ steady: true, while: { sunlit: true, lightAtLeast: 8 } });
    component.press(press => {
        press.selfEffect("minecraft:absorption", { showParticles: false, showIcon: false });
        press.sound("minecraft:block.beacon.power_select");
    });
});
