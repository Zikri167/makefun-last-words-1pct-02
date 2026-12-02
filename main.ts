import { mkdirSync, writeFileSync } from "node:fs";

// The battery's last words at 1%: it clung on for 43 borrowed minutes,
// and the owner spent them on the pettiest possible thing. The punch
// ("new partners") lands as the final words of the line.
const line =
  "I clung to 1% for 43 minutes so you could rank your exes' new partners.";

mkdirSync("/output", { recursive: true });
// Write the line exactly, with no trailing newline.
writeFileSync("/output/entry.txt", line, "utf8");
