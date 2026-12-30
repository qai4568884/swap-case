import fs from "node:fs"
let input = process.env.MAKEFUN_INPUT_DIR || "/input"
let output = process.env.MAKEFUN_OUTPUT_DIR || "/output"
let name = fs.readdirSync(input).find(file => file.endsWith(".in"))
let data = fs.readFileSync(`${input}/${name}`)
data.forEach((byte, index) => {
  if ((byte | 32) > 96 && (byte | 32) < 123) data[index] ^= 32
})
fs.mkdirSync(output, {recursive:true})
fs.writeFileSync(`${output}/${name.slice(0,-3)}.out`, data)
