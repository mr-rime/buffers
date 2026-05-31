

const buf = Buffer.from([72, 101, 108, 108, 111])
const buf2 = Buffer.from("Hello")
const buf3 = Buffer.alloc(4)

buf3[0] = 65
buf3[1] = 66
buf3[2] = 67
buf3[3] = 68


console.log(buf.toString())
console.log(buf2)
console.log(buf3.toString())


// -------------------


const ints = Buffer.alloc(4)

ints.writeInt32BE(1000)


console.log("value: ", ints.readInt32BE())


// ------------------------

const b1 = Buffer.from("Hello ")
const b2 = Buffer.from("World")

const result = Buffer.concat([b1, b2])


console.log(result.toString())

// --------------------------


const fs = require("fs")

const stream = fs.createReadStream("large.txt")


// stream.on('data', (chunk) => {
//     console.log(chunk)
// })

// ------


const safe = Buffer.alloc(8)

safe.write("Node")

console.log(safe)
console.log(safe.toString())

const unsafe = Buffer.allocUnsafe(8)

console.log(unsafe)