import { mkdirSync, writeFileSync } from "node:fs";

// The parallel "on time … on time" gives Monday's machines a perfect record, leaving
// the blame nowhere else to go. "Still managed" frames the failure as an achievement,
// and ending on "unreliable appliance" lands the self-own as the final image.
const entry = "This Monday, my alarm rang on time and my coffee brewed on time—I still managed to be the only unreliable appliance in the house.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
