// Ore seeding: breaking an ore sometimes turns a touching stone block into the same ore (variant), never for placed or Silk Touched ore.
component(component => {
    component.on("block_broken", { blockType: "#thematic:quarry_ores", placedByPlayer: false, droppedItself: false, chance: 0.18 }, broken => {
        broken.transformBlock({
            to: "event_block", pick: "random_neighbour", keepProperties: false,
            filter: ["minecraft:stone", "minecraft:deepslate", "minecraft:tuff"],
            variant: { prefix: "deepslate_", when: "minecraft:deepslate" }
        });
        broken.sound("minecraft:block.amethyst_cluster.place", { volume: 0.8, pitch: 1.3 });
    });
});
