// Swing line on a hold key: tap to zip, hold to swing, release to fly on; range and tuning come from the ability's stats entry.
component(component => {
    component.hold(hold => hold.then("swinging"));
    component.phase("swinging", phase => {
        phase.on("release", reaction => reaction.then("ready"));
    });

    component.tether({ line: "swing", entity: "thematic:web_line_entity" });
});
