import { globSync, readFileSync, writeFileSync } from "fs";
const [input] = globSync("/input/*");
writeFileSync(input.replace("input", "output").replace(".in", ".out"),
  readFileSync(input, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
