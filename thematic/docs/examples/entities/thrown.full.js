// data/<ns>/entities/<file>.js. Thrown-body entity types: each flies as one throwable definition (data/<ns>/throwables/<id>).
// Flight hitbox is the throwable's size; "size" here is only the type's starting box.

// Same id as its throwable: data/mypack/throwables/billy_club.json.
entity("billy_club", "thematic:thrown", e => e.set({
    size: [0.5, 0.5],
    spawn_group: "misc",
    track_range: 4,
    update_rate: 20
}));

// An old id that loads as a newer throwable.
entity("old_knife", "thematic:thrown", e => e.set({
    throwable: "mypack:throwing_knife",
    size: [0.25, 0.25],
    spawn_group: "misc",
    render: { kind: "thrown" }
}));
