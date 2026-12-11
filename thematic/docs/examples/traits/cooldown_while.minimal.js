// data/<ns>/ability/<any folders>/<id>.js (file name = id). cooldown with while: recharges only while the wearer stands in the sun.
component(component => {
    component.cooldown({ while: { sunlit: true } });
    component.press(press => press.selfEffect("minecraft:absorption"));
});
