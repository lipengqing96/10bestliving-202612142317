import fs from "fs";
import path from "path";
const root = process.cwd();
function w(fp, content) {
  var full = path.join(root, fp);
  fs.mkdirSync(path.dirname(full), {recursive: true});
  fs.writeFile(full, content, "utf8");
  console.log("Created: " + fp);
}
'?console.log('Generator ready');