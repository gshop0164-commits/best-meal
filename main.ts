// The Best Meal You Ever Had — entry program.
// A single sentence about the best meal ever had, written to /output/entry.txt
// (at most 200 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const sentence = [
  "The best meal I ever had was soto ayam at 2 a.m. in Jakarta,",
  "eaten off a plastic stool while the steam fogged my glasses",
  "and the vendor ladled broth like he had done it a thousand nights before.",
].join(" ");

if ([...sentence].length > 200) throw new Error("sentence over 200 characters");
if (sentence.includes("\n")) throw new Error("sentence must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(sentence);
console.log("chars:", [...sentence].length);
