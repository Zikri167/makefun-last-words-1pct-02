// Last Words at One Percent — entry program.
// The battery spends its last percent keeping one unsaved breakup note
// alive, and quotes it just before the screen goes dark. This program
// writes that single line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const lastWords =
  "I'm at 1% keeping your only unsaved breakup note alive: 'I'm leaving you, Mar—'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords);
