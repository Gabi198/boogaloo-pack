// data/<ns>/ability/<any folders>/<id>.js (file name = id). lookingAtBlock asks about the block in view; a bare id is minecraft's, "#ns:tag" a tag.
component(component => {
    component.on("use_item", { lookingAtBlock: { filter: ["lantern", "soul_lantern"], range: 5 } }, used => {
        used.sound("minecraft:block.beacon.power_select", { world: true });
    });
});
