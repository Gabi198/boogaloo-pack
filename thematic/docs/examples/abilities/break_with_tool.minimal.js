// Vein miner: a broken ore takes its vein with it, mined with the held tool (Fortune/Silk Touch count, toolWear, harvestableOnly).
component(component => {
    component.on("block_broken", { blockType: "#thematic:quarry_ores" }, broken => {
        broken.breakPattern("vein", { vein: "event_block", max: 31, tool: "held", toolWear: true, harvestableOnly: true });
    });
});
