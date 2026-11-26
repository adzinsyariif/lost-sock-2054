import { mkdirSync, writeFileSync } from "node:fs";

// Final: washer-seal premise, tightened. Socks really vanish into the seal,
// so the premise is inevitable; the sock found a society there instead of
// mourning the dryer or its missing partner. 103 chars; punchline last.
const entry =
  "Update: I'm not lost. I'm in the washing machine seal. We have a society here. Our mayor is a hair tie.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
