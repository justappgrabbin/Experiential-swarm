// Synthia Contact 2 | mask6 → mask6 | generated truth table
const table=Uint8Array.of(59,59,27,27,47,47,15,15,49,49,17,17,37,37,5,5,58,58,26,26,46,46,14,14,48,48,16,16,36,36,4,4,59,59,27,27,47,47,15,15,49,49,17,17,37,37,5,5,58,58,26,26,46,46,14,14,48,48,16,16,36,36,4,4)
export default function transform(input){
 if(!Number.isInteger(input)||input<0||input>63)throw RangeError('Expected integer 0–63')
 return table[input]
}
