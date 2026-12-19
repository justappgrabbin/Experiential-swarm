// Synthia Contact 2 | mask6 → mask6 | generated truth table
const table=Uint8Array.of(4,4,36,36,16,16,48,48,14,14,46,46,26,26,58,58,5,5,37,37,17,17,49,49,15,15,47,47,27,27,59,59,4,4,36,36,16,16,48,48,14,14,46,46,26,26,58,58,5,5,37,37,17,17,49,49,15,15,47,47,27,27,59,59)
export default function transform(input){
 if(!Number.isInteger(input)||input<0||input>63)throw RangeError('Expected integer 0–63')
 return table[input]
}
