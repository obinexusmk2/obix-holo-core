/**
 * TORUS PARAMETERIZATION
 *
 * Standard torus surface:
 *   x(θ, φ) = (R + r·cos(θ)) · cos(φ)
 *   y(θ, φ) = (R + r·cos(θ)) · sin(φ)
 *   z(θ, φ) = r · sin(θ)
 *
 * Where:
 *   R = major radius (center to tube center)
 *   r = minor radius (tube radius)
 *   θ = tube angle [0, 2π]
 *   φ = revolution angle [0, 2π]
 *
 * @param {object} options
 * @param {number} options.R - Major radius (default 100)
 * @param {number} options.r - Minor radius (default 40)
 * @param {number} options.tubularSegments - θ resolution (default 16)
 * @param {number} options.radialSegments - φ resolution (default 16)
 * @returns {{ vertices: number[], faces: number[], normals: number[], uvs: number[] }}
 */
export function generateTorus({ R, r, tubularSegments, radialSegments }?: {
    R: number;
    r: number;
    tubularSegments: number;
    radialSegments: number;
}): {
    vertices: number[];
    faces: number[];
    normals: number[];
    uvs: number[];
};
/**
 * CUP → TORUS MORPHING
 *
 * The cup's two holes (handle opening + cup opening) share topological
 * properties with the torus's two holes (tube hole + revolution hole).
 *
 * This function computes the interpolated vertex positions during
 * the cup-to-torus morph transition.
 *
 * t=0 → cup (cylindrical approximation)
 * t=1 → torus (full revolution)
 *
 * @param {object} cupGeometry - Vertex array from cup cylinder
 * @param {object} torusGeometry - Vertex array from generateTorus
 * @param {number} t - Morph parameter [0, 1]
 * @returns {number[]} Interpolated vertex array
 */
export function morphCupToTorus(cupGeometry: object, torusGeometry: object, t: number): number[];
/**
 * GENUS CLASSIFICATION
 *
 * Euler characteristic: χ = V - E + F
 * Genus: g = (2 - χ) / 2
 *
 * For a torus:  χ = 0, g = 1 (one hole)
 * For a cup:    topologically equivalent to torus → g = 1
 * For a sphere: χ = 2, g = 0 (no holes)
 *
 * This proves the holographic equivalence between physical cup
 * and digital torus projection.
 *
 * @param {number} V - Vertex count
 * @param {number} E - Edge count
 * @param {number} F - Face count
 * @returns {{ eulerCharacteristic: number, genus: number, isTorusEquivalent: boolean }}
 */
export function classifyGenus(V: number, E: number, F: number): {
    eulerCharacteristic: number;
    genus: number;
    isTorusEquivalent: boolean;
};
/**
 * CYLINDER → TORUS GENUS PROOF
 *
 * Demonstrates that a cup (open cylinder) can be reduced to a torus
 * by topological deformation (homeomorphism), confirming the
 * physical cup IS mathematically equivalent to the digital torus.
 *
 * @returns {object} Proof object with classification results
 */
export function proveCupTorusEquivalence(): object;
//# sourceMappingURL=TorusTopology.d.ts.map