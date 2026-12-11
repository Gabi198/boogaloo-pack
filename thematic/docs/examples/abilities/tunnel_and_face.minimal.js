// Tunneller: each block mined clears a line onward along the look with the held pickaxe, stopping at anything it may not take.
component(component => {
    component.on("block_broken", { sneaking: false }, broken => {
        broken.breakPattern("line", { length: tuned("radius"), tool: "held", toolWear: true, harvestableOnly: true, skipBlockEntities: true });
    });
});
