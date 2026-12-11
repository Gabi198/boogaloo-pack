// Squad command console: the key opens it; widget ids double as typed commands ("recall", "strike 2"). One button and one pick-a-target mode.
// defaultMode lets the key quick-cast without opening it. You supply: my_pack:squad, the my_pack.console.* lang keys (+ .tip), and the suit key.
const SQUAD = "my_pack:squad";
const GROUP = "my_squad_";
const SLOTS = [1, 2, 3];
const SPENT_FOR = 60;

function slotTag(n) { return GROUP + n; }

function deploy(actions, n) {
    actions.summon(SQUAD, {
        keepOne: true, at: "wearer", tag: slotTag(n), options: { slot: n },
        creditOwner: true, neverTargetOwner: true, dismissOnUnequip: true,
        shareDamageToOwner: { share: 1, ignoreHurtCooldown: true },
    });
}

component(component => {
    component.press(press => press.then("ready"));
    component.console({ group: GROUP, defaultMode: "strike" }, con => {
        con.page("squad", { label: "my_pack.console.page" }, page => {
            page.window("orders", { title: "my_pack.console.page", x: 0.3, y: 0.12, w: 0.4, h: 0.5 }, win => {
                // The label's ".tip" key is its tooltip.
                win.button("deploy", { label: "my_pack.console.deploy", icon: "minecraft:firework_rocket", hotkey: "d" }, a => {
                    SLOTS.forEach(n => a.when({ not: { flag: "my_squad_spent_" + n } }, free => deploy(free, n)));
                });
                // Pick a target; the callback runs per unit sent and marks it spent.
                win.mode("strike", { label: "my_pack.console.strike", icon: "minecraft:tnt", hotkey: "x",
                    picks: ["target"], slots: SLOTS.length, once: false, prompt: "my_pack.console.strike_prompt" },
                    (a, n) => {
                        a.setFlag("my_squad_spent_" + n, { for: SPENT_FOR });
                        a.markDeadline("my_squad_spent_until_" + n, { for: SPENT_FOR });
                    });
                win.units("cards", { label: "my_pack.console.units", slots: SLOTS.length,
                    card: { showHealth: true, showOrder: true, spentFlag: "my_squad_spent_", spentUntil: "my_squad_spent_until_", rebuildSeconds: SPENT_FOR, pool: true } });
            });
        });
    });
});
