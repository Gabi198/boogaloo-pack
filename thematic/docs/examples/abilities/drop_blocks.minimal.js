// Rockfall: one block drops over a random point and vanishes where it lands, unless on_land says otherwise.
component(component => {
    component.cooldown();

    component.press(press => {
        press.dropBlocks(["minecraft:stone", "minecraft:gravel"], { radius: tuned("radius"), above: 12 });
    });
});
