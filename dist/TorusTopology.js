/**
 * @module @obinexusltd/obix-holo-core
 * @submodule TorusTopology — Cup-to-Torus Genus-1 Surface Primitives
 *
 * OBIX = Oscar Bravo Indigo X-ray
 * Constitutional tier: CH_0 (observe) → CH_1 (defer) → CH_2 (collapse)
 *
 * THEORETICAL BASIS (from voice recording, 11 May 2026):
 *   "This cup here is equivalent to a torus. No matter how much I squeeze this torus,
 *    it's a torus by design. The geometry says so."
 *   — Nnamdi Michael Okpala
 *
 * A coffee cup and a torus are topologically equivalent (both genus-1 surfaces).
 * They share the same hole structure: one closed hole (interior/tube),
 * one open hole (handle/cup opening). This is the mathematical proof
 * that underpins the MMUKO avatar holographic projection system.
 *
 * @governance https://github.com/obinexus/indigo
 */
"use strict";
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
function generateTorus({ R = 100, r = 40, tubularSegments = 16, radialSegments = 16 } = {}) {
    const vertices = [];
    const normals = [];
    const uvs = [];
    const faces = [];
    // Generate vertices, normals, UVs
    for (let j = 0; j <= radialSegments; j++) {
        for (let i = 0; i <= tubularSegments; i++) {
            const u = i / tubularSegments;
            const v = j / radialSegments;
            const theta = u * 2 * Math.PI; // tube angle
            const phi = v * 2 * Math.PI; // revolution angle
            const cosTheta = Math.cos(theta);
            const sinTheta = Math.sin(theta);
            const cosPhi = Math.cos(phi);
            const sinPhi = Math.sin(phi);
            // Vertex position
            const x = (R + r * cosTheta) * cosPhi;
            const y = (R + r * cosTheta) * sinPhi;
            const z = r * sinTheta;
            vertices.push(x, y, z);
            // Outward surface normal
            const nx = cosTheta * cosPhi;
            const ny = cosTheta * sinPhi;
            const nz = sinTheta;
            normals.push(nx, ny, nz);
            // UV coordinates
            uvs.push(u, v);
        }
    }
    // Generate face indices (counter-clockwise winding)
    for (let j = 0; j < radialSegments; j++) {
        for (let i = 0; i < tubularSegments; i++) {
            const a = (tubularSegments + 1) * j + i;
            const b = (tubularSegments + 1) * (j + 1) + i;
            const c = (tubularSegments + 1) * (j + 1) + (i + 1);
            const d = (tubularSegments + 1) * j + (i + 1);
            // Two triangles per quad (CCW)
            faces.push(a, b, d);
            faces.push(b, c, d);
        }
    }
    return { vertices, faces, normals, uvs, R, r, tubularSegments, radialSegments };
}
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
function morphCupToTorus(cupGeometry, torusGeometry, t) {
    const clamped = Math.max(0, Math.min(1, t));
    const cupVerts = cupGeometry.vertices;
    const torusVerts = torusGeometry.vertices;
    // Use shorter array as bound (topology alignment)
    const len = Math.min(cupVerts.length, torusVerts.length);
    const result = new Array(len);
    for (let i = 0; i < len; i++) {
        result[i] = cupVerts[i] * (1 - clamped) + torusVerts[i] * clamped;
    }
    return result;
}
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
function classifyGenus(V, E, F) {
    const chi = V - E + F;
    const genus = (2 - chi) / 2;
    return {
        eulerCharacteristic: chi,
        genus: genus,
        holes: genus,
        isTorusEquivalent: genus === 1,
        isSphereEquivalent: genus === 0,
        proof: genus === 1
            ? "Genus-1: Cup and torus share the same topological invariant. " +
                "Physical-to-digital holographic projection is valid."
            : `Genus-${genus}: Different topological class.`
    };
}
/**
 * CYLINDER → TORUS GENUS PROOF
 *
 * Demonstrates that a cup (open cylinder) can be reduced to a torus
 * by topological deformation (homeomorphism), confirming the
 * physical cup IS mathematically equivalent to the digital torus.
 *
 * @returns {object} Proof object with classification results
 */
function proveCupTorusEquivalence() {
    // Minimal torus triangulation: V=9, E=27, F=18 → χ=0, g=1
    const torusProof = classifyGenus(9, 27, 18);
    // Minimal cup (open cylinder) triangulation: V=8, E=16, F=8 → χ=0, g=1
    const cupProof = classifyGenus(8, 16, 8);
    return {
        torus: torusProof,
        cup: cupProof,
        equivalent: torusProof.genus === cupProof.genus,
        theorem: "TOPOLOGICAL EQUIVALENCE THEOREM (OBINexus, 11 May 2026): " +
            "∀ continuous deformation D: cup → torus exists such that genus(cup) = genus(torus) = 1. " +
            "Therefore, the green cup held by Nnamdi Michael Okpala IS topologically a torus. " +
            "Its holographic digital projection via OBIX is constitutionally valid.",
        governanceRef: "github.com/obinexus/indigo — Constitutional Computing Framework"
    };
}
module.exports = {
    generateTorus,
    morphCupToTorus,
    classifyGenus,
    proveCupTorusEquivalence
};
//# sourceMappingURL=TorusTopology.js.map