# Thematic content pack

This folder is a Thematic content pack (JSON, JavaScript abilities and art), not a Java project.

To verify work: run `/thematic pack validate` in game after `/reload`. It names every file and field that failed to
load. `/thematic pack errors` lists what is still wrong, and the game log shows `unknown field` warnings. Scripts can
also be checked with `npx -p typescript tsc -p jsconfig.json`.

@AGENTS.md
