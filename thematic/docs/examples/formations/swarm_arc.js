// @formation "Swarm Arc"
// @description A shallow arc across the target's front, the units spread evenly along it.
// @pattern surround
// @cadence 5
// data/<ns>/formations/<id>.js (file name = id). plan(ctx) runs every @cadence ticks and returns { units: [{ point, face? }] } in unit order.
// ctx: owner, target (may be null), units, params.radius/height, state (kept between calls); helpers vec, add, sub, scale, norm, flat, rotY, len, dist.
var ARC = 140;

function plan(ctx) {
    var centre = ctx.target ? ctx.target.pos : ctx.owner.pos;
    // The arc opens from the target back toward the owner.
    var back = norm(flat(sub(ctx.owner.pos, centre)));
    if (len(back) === 0) {
        back = vec(0, 0, 1);
    }
    var count = Math.max(1, ctx.units.length);
    var out = [];
    for (var i = 0; i < ctx.units.length; i++) {
        var angle = count === 1 ? 0 : (-ARC / 2 + ARC * i / (count - 1)) * Math.PI / 180;
        var spot = add(centre, scale(rotY(back, angle), ctx.params.radius));
        out.push({ point: add(spot, vec(0, ctx.params.height, 0)), face: centre });
    }
    return { units: out };
}
