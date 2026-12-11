// data/<ns>/ability/<any folders>/<id>.js (file name = id). damage_taken: every hit on the wearer lands at three quarters while the suit has it.
component(component => {
    component.cooldown();
    component.traits({ damageTaken: { times: 0.75 } });
});
