// An abstract base: a shape to inherit, never registered as an item (no model or texture).
// example_gun.js extends it; delete it if your pack has one gun.
gun(gun => {
    gun.abstract();
    gun.stats({
        maxAmmoCapacity: 6,
        maxAmmoPerReloadIteration: 1,
        pelletCount: 12,
        pelletSpread: 0.1,
        damage: 1.4,
        rpm: 68,
    });
    gun.recoil({
        gunRecoilInitialAmplitude: 1.3,
        shakeRecoilAmplitude: 2.0,
        shakeRecoilSpeed: 2.0,
        viewRecoilAmplitude: 10.0,
    });
    gun.fireModes("SINGLE");
    // One shell per RELOADING beat; keep each beat as long as its clip's last keyframe.
    gun.reloadPhase("PREPARING", 250, "animation.model.prepare");
    gun.reloadPhase("RELOADING", 700, "animation.model.load");
    gun.reloadPhase("COMPLETING", 600, "animation.model.finish");
});
