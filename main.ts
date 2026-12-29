// Reverse the lines of a text file, byte for byte, in Node.js 22.
//
// Grader mode (no argument): read the only file in /input and write
// /output/<id>.out with the same id. Brief mode (one argument): read that
// path and write the reversed text to standard output.
//
// Only LF (0x0A) ends a line. A trailing LF ends the last line and does not
// add an empty one; a last line without an LF still counts and gains one in
// the output. An empty input produces empty output. Working on raw bytes
// keeps CR, BOM, NUL and every other character exactly as it was.

const fs = require("node:fs");
const path = require("node:path");

function reversedLines(data) {
  if (data.length === 0) return data;
  const starts = [0];
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a && i + 1 < data.length) starts.push(i + 1);
  }
  const endsWithLf = data[data.length - 1] === 0x0a;
  const out = Buffer.alloc(endsWithLf ? data.length : data.length + 1);
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    let end;
    if (k + 1 < starts.length) end = starts[k + 1] - 1;
    else end = endsWithLf ? data.length - 1 : data.length;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 0x0a;
  }
  return out;
}

function main() {
  const arg = process.argv[2];
  if (arg) {
    process.stdout.write(reversedLines(fs.readFileSync(arg)));
    return;
  }
  const names = fs.readdirSync("/input");
  const name = names.find((n) => n.endsWith(".in")) || names[0];
  const id = name.replace(/\.in$/, "");
  const answer = reversedLines(fs.readFileSync(path.join("/input", name)));
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", id + ".out"), answer);
}

main();
