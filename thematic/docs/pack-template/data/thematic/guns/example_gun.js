// A working gun: extends example_base_shotgun.js (a .json base works too) and borrows Thematic's model via gun.model().
// The base names a clip per reload phase, so gun.clip() only adds the shot.
gun(gun => {
    gun.parent("thematic:example_base_shotgun");
    gun.model("alfreds_shotgun");
    gun.hud("thematic:example_hud");
    gun.stats({ damage: 1.2, rpm: 75 });
    gun.sounds({ fireSound: "shotgun_fire", reloadSound: "reload" });
    gun.clip("fire", "animation.model.fire");
    gun.feature("Aiming", { zoom: 0.25 });
});
