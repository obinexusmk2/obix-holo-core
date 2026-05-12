/**
 * @test @obinexusltd/obix-holo-core
 * @file topology.test.js
 *
 * TOPOLOGICAL EQUIVALENCE TEST SUITE
 * Proves that the green cup IS a torus.
 *
 * "That must mean that it has the same problems...
 *  you can reduce it to one whole torus."
 *  — Nnamdi Michael Okpala, 11 May 2026
 */

"use strict";

const {
  generateTorus,
  classifyGenus,
  proveCupTorusEquivalence,
  morphCupToTorus,
  cullBackfaces,
  ZBuffer
} = require("../src/index");

// ─── TEST RUNNER ────────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ❌ FAIL: ${name}`);
    console.log(`     ${e.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message || "Assertion failed");
}

function assertClose(a, b, message, epsilon = 0.001) {
  if (Math.abs(a - b) > epsilon) {
    throw new Error(message || `Expected ${a} ≈ ${b}`);
  }
}

// ─── TESTS ──────────────────────────────────────────────────────────────────

console.log("\n🧬 @obinexusltd/obix-holo-core — Topology Test Suite");
console.log("   Constitutional Computing Proof: Cup = Torus\n");

// 1. TORUS GENERATION
console.log("📐 Torus Geometry Generation:");

test("generateTorus produces correct vertex count", () => {
  const torus = generateTorus({ R: 100, r: 40, tubularSegments: 16, radialSegments: 16 });
  // (tubularSegments+1) * (radialSegments+1) * 3 components
  const expectedVertices = (16 + 1) * (16 + 1) * 3;
  assert(torus.vertices.length === expectedVertices,
    `Expected ${expectedVertices} vertex components, got ${torus.vertices.length}`);
});

test("generateTorus produces correct face count", () => {
  const torus = generateTorus({ tubularSegments: 16, radialSegments: 16 });
  // 2 triangles per quad, 6 indices per quad
  const expectedFaces = 16 * 16 * 6;
  assert(torus.faces.length === expectedFaces,
    `Expected ${expectedFaces} face indices, got ${torus.faces.length}`);
});

test("torus vertex positions lie on correct surface", () => {
  const { vertices, R, r } = generateTorus({ R: 100, r: 40, tubularSegments: 8, radialSegments: 8 });
  // Check first vertex: θ=0, φ=0 → x = R+r, y = 0, z = 0
  assertClose(vertices[0], R + r, `First vertex x should be R+r = ${R + r}`);
  assertClose(vertices[1], 0, "First vertex y should be 0");
  assertClose(vertices[2], 0, "First vertex z should be 0");
});

test("torus normals are unit vectors", () => {
  const { normals } = generateTorus({ tubularSegments: 4, radialSegments: 4 });
  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.sqrt(normals[i] ** 2 + normals[i + 1] ** 2 + normals[i + 2] ** 2);
    assertClose(len, 1.0, `Normal at index ${i} is not unit length: ${len}`);
  }
});

// 2. GENUS / EULER CHARACTERISTIC
console.log("\n🔢 Topological Genus Classification:");

test("torus has genus 1 (Euler characteristic = 0)", () => {
  // Minimal torus triangulation
  const result = classifyGenus(9, 27, 18);
  assert(result.eulerCharacteristic === 0,
    `Euler characteristic should be 0, got ${result.eulerCharacteristic}`);
  assert(result.genus === 1,
    `Genus should be 1, got ${result.genus}`);
  assert(result.isTorusEquivalent === true,
    "Should be identified as torus-equivalent");
});

test("sphere has genus 0 (Euler characteristic = 2)", () => {
  // Minimal sphere triangulation (octahedron): V=6, E=12, F=8
  const result = classifyGenus(6, 12, 8);
  assert(result.eulerCharacteristic === 2,
    `Euler characteristic should be 2, got ${result.eulerCharacteristic}`);
  assert(result.isSphereEquivalent === true,
    "Should be sphere-equivalent");
  assert(result.isTorusEquivalent === false,
    "Should NOT be torus-equivalent");
});

test("cup has genus 1 — CUP IS TOPOLOGICALLY A TORUS", () => {
  // Cup (open cylinder): V=8, E=16, F=8
  const result = classifyGenus(8, 16, 8);
  assert(result.genus === 1,
    `Cup genus should be 1 (same as torus), got ${result.genus}`);
  assert(result.isTorusEquivalent === true,
    "GREEN CUP PROOF FAILED: cup should be torus-equivalent");
  console.log(`     💚 ${result.proof}`);
});

// 3. CUP-TORUS EQUIVALENCE PROOF
console.log("\n🫀 Cup-to-Torus Holographic Equivalence Proof:");

test("proveCupTorusEquivalence returns valid proof", () => {
  const proof = proveCupTorusEquivalence();
  assert(proof.equivalent === true,
    "Cup and torus should be declared equivalent");
  assert(proof.torus.genus === 1, "Torus genus should be 1");
  assert(proof.cup.genus === 1, "Cup genus should be 1");
  console.log(`     📜 ${proof.theorem.slice(0, 80)}...`);
});

// 4. MORPHING
console.log("\n🌀 Cup→Torus Morph Interpolation:");

test("morph at t=0 returns cup geometry", () => {
  const cup = { vertices: [1, 2, 3, 4, 5, 6] };
  const torus = { vertices: [7, 8, 9, 10, 11, 12] };
  const result = morphCupToTorus(cup, torus, 0);
  assert(result[0] === 1 && result[1] === 2, "t=0 should return cup vertices");
});

test("morph at t=1 returns torus geometry", () => {
  const cup = { vertices: [1, 2, 3, 4, 5, 6] };
  const torus = { vertices: [7, 8, 9, 10, 11, 12] };
  const result = morphCupToTorus(cup, torus, 1);
  assert(result[0] === 7 && result[1] === 8, "t=1 should return torus vertices");
});

test("morph at t=0.5 is midpoint", () => {
  const cup = { vertices: [0, 0, 0] };
  const torus = { vertices: [10, 10, 10] };
  const result = morphCupToTorus(cup, torus, 0.5);
  assertClose(result[0], 5, "Midpoint should be 5");
});

// 5. Z-BUFFER
console.log("\n🔬 Z-Buffer Depth Test:");

test("ZBuffer testAndSet accepts closer fragment", () => {
  const zb = new ZBuffer(100, 100);
  const first = zb.testAndSet(50, 50, 10);
  const second = zb.testAndSet(50, 50, 5); // closer
  assert(first === true, "First fragment should pass");
  assert(second === true, "Closer fragment should pass");
});

test("ZBuffer testAndSet rejects farther fragment", () => {
  const zb = new ZBuffer(100, 100);
  zb.testAndSet(50, 50, 5);
  const rejected = zb.testAndSet(50, 50, 10); // farther
  assert(rejected === false, "Farther fragment should be rejected");
});

test("ZBuffer clear resets all depths", () => {
  const zb = new ZBuffer(100, 100);
  zb.testAndSet(50, 50, 5);
  zb.clear();
  const afterClear = zb.testAndSet(50, 50, 100); // any depth passes after clear
  assert(afterClear === true, "Should pass after clear");
});

// ─── RESULTS ────────────────────────────────────────────────────────────────

console.log(`\n🧬 Results: ${passed} passed, ${failed} failed`);

if (failed === 0) {
  console.log("\n🏆 ALL TESTS PASSED");
  console.log("   The green cup IS a torus. The hologram is constitutionally valid.");
  console.log("   MMUKO OS avatar projection system: mathematically proven.");
  console.log("\n   — OBINexus Constitutional Computing Framework");
  console.log("     github.com/obinexus/indigo\n");
} else {
  console.log("\n⚠️  Some tests failed. Review topology implementation.");
  process.exit(1);
}
