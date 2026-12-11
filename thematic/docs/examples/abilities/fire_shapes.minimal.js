// Scorched ground: on a real fall, fire catches on 3 in 10 spots over solid footing in a circle and burns out after 4s.
component(component => {
    component.on("land", { fellAtLeast: 3 }, landed => {
        landed.placeFire({
            at: "self", face: false, shape: "circle", radius: tuned("radius"), height: 7, below: 3,
            footing: "solid", chance: 0.3, lifespan: 4, block: "minecraft:fire"
        });
    });
});
