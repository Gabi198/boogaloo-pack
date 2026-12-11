// Hammer landing: mines the 3x3 floor with the toolkit pickaxe (fallThrough), skipping block entities and the HARD list; drops at the feet.
const HARD = ["minecraft:obsidian", "minecraft:crying_obsidian", "minecraft:spawner", "minecraft:end_portal_frame"];

component(component => {
    component.on("land", { fellAtLeast: 2 }, landed => {
        landed.breakPattern("plane", {
            at: "below", orient: "horizontal", radius: 1, fallThrough: 1,
            filter: "#minecraft:mineable/pickaxe", except: HARD, skipBlockEntities: true, dropAt: "wearer",
            tool: { nbt: { ThematicComponentType: "toolkit", ToolkitTool: ["pickaxe", "silk_pickaxe"] }, fallback: "minecraft:netherite_pickaxe" },
            countKey: "floor"
        }, broke => {
            broke.sound("minecraft:block.stone.break", { volume: 1, pitch: 0.7 });
        });
    });
});
