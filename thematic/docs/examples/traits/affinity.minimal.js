// data/<ns>/ability/<any folders>/<id>.js (file name = id). affinity: weak to fire; its hits land 16% harder and bring the weakness debuffs.
component(component => {
    component.cooldown();
    component.traits({ affinity: { kind: "weakness", element: "fire" } });
});
