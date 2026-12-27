import { globSync, readFileSync, writeFileSync } from "fs";
const [file] = globSync("/input/*");
writeFileSync(file.replace("input", "output").replace(".in", ".out"),
  readFileSync(file, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
