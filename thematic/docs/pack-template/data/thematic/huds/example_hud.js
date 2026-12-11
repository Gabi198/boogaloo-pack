// Ammo counter layout. A HUD is its own content kind: point any gun at it with gun.hud("thematic:example_hud").
// /reload picks up changes.
hud(hud => {
    hud.text("{ammo} / {capacity}", {
        anchor: "BOTTOM_RIGHT",
        x: -12,
        y: -22,
        scale: 1.5,
        color: "#FFFFFF",
        when: "notAiming",
    });
    hud.bar("reloadProgress", {
        anchor: "BOTTOM_CENTER",
        x: 0,
        y: -46,
        width: 62,
        height: 3,
        color: "#FFFFFF",
        background: "#80000000",
        when: "reloading",
    });
});
