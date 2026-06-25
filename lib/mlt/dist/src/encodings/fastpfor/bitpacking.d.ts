/**
   * Pack 32 numberegers
   *
   * @param input
   *                source array
   * @param inpos
   *                position in source array
   * @param output
   *                output array
   * @param outpos
   *                position in output array
   * @param bit
   *                number of bits to use per numbereger
   */
export declare function fastpack(input: Uint32Array, inpos: number, output: Uint32Array, outpos: number, bit: number): void;
/**
 * Unpack 32 numberegers
 *
 * @param input
 *                source array
 * @param inpos
 *                position in source array
 * @param output
 *                output array
 * @param outpos
 *                position in output array
 * @param bit
 *                number of bits to use per numbereger
 */
export declare function fastpackwithoutmask(input: Uint32Array, inpos: number, output: Uint32Array, outpos: number, bit: number): void;
/**
 * Pack the 32 numberegers
 *
 * @param input
 *                source array
 * @param inpos
 *                starting ponumber in the source array
 * @param output
 *                output array
 * @param outpos
 *                starting ponumber in the output array
 * @param bit
 *                how many bits to use per numbereger
 */
export declare function fastunpack(model: {
    input: Uint32Array;
    inpos: number;
    output: Uint32Array;
    outpos: number;
    bit: number;
}): void;
