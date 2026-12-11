// Phasing: the wearer walks through blocks on top of the floor (movement tunnel); touching bedrock or a barrier ends it early.
component(component => {
    component.cooldown();
    component.press(press => press.then("phasing"));

    component.phase("phasing", phase => {
        phase.lasts("duration");
        phase.traits({ movement: { tunnel: true } });
    });
});
