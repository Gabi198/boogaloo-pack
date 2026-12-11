// Swing line with every option: pose set, anchor effect, broadcast clips, tricks, sounds, reel and swing windows in ticks.
component(component => {
    component.hold(hold => hold.then("swinging"));
    component.phase("swinging", phase => {
        phase.on("release", reaction => reaction.then("ready"));
    });

    component.tether({
        line: "swing",
        entity: "thematic:web_line_entity",
        poses: "web",
        traced: "thematic:spider_tracer",
        clips: {
            swingRight: "web_sling_right",
            swingLeft: "web_sling_left",
            zip: "web_zip",
            air: "web_air",
            kickoff: "web_kickoff",
            shootRight: "web_shoot_right",
            shootLeft: "web_shoot_left",
            climb: "web_climb",
            cling: "web_cling",
        },
        tricks: { front: "web_flip_front", back: "web_flip_back", left: "web_twist_left", right: "web_twist_right", ticks: 14, gap: 10, priority: 2 },
        sounds: { shot: ["spiderman_web_shot_1", "spiderman_web_shot_2"], attach: "spiderman_web_attach_1", snap: "spiderman_web_snap" },
        reel: { speed: 1.1, blend: 0.45, releaseAt: 2.4 },
        windows: { reweb: 24, climb: 3, kickoff: 8, debris: 12, air: 400, zip: 100 },
    });
});
