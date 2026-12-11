// data/<ns>/programs/<name>.js (lowercase, digits, _ or -, up to 32 chars). A script the player runs on their units; a console seeds it with con.programs({ templates: ["<ns>:<name>"] }).
// Sandboxed: acts only through `drone`, within 32 blocks of the owner. The @input lines are what the console asks for: name, kind (point, area, chest, entity, path), prompt, optional, default=owner|look|here.
// @input spot point "Where should the unit stand guard? (Enter: here)" optional default=here

function* main(drone, owner, args) {
    while (true) {
        var threats = drone.scanEntities({ center: args.spot, radius: 8, where: { hostile: true, not: { owned: true } }, limit: 1 });
        if (threats.length > 0) {
            yield drone.attack(threats[0]);
        } else {
            yield drone.moveTo(args.spot);
            yield drone.sleep(2);
        }
    }
}
