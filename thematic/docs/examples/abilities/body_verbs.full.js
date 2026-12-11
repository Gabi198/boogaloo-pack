// Miner's calm: faces the nearest ore (findBlock + lookAt), puts out the wearer's flames, switches on a move after clearing a copied form.
component(component => {
    component.cooldown();
    component.press(press => {
        press.findBlock("#thematic:quarry_ores", { radius: 12 });
        press.lookAt({ spot: true });
        press.extinguish({ who: "self" });
        press.setActive("malleability", { for: 1.5, clearCapture: true });
    });
});
