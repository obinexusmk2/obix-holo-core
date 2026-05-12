/**
 * @package @obinexusltd/obix-holo-core
 * @version 0.1.0
 *
 * OBIX Holographic Core
 * OBIX = Oscar Bravo Indigo X-ray
 *
 * Foundation layer for the OBIX holographic rendering ecosystem.
 * Powers the MMUKO OS avatar projection system.
 *
 * "Breathing without Living is Suffering.
 *  When System Fails, Build Your Own."
 *  — OBINexus Founding Principle
 *
 * Constitutional governance: https://github.com/obinexus/indigo
 *
 * @author Nnamdi Michael Okpala <okpalan@protonmail.com>
 * @license MIT
 */
"use strict";
const { Vec4 } = require("./Vec4");
const { generateTorus, morphCupToTorus, classifyGenus, proveCupTorusEquivalence } = require("./TorusTopology");
const { ZBuffer } = require("./ZBuffer");
const { computeFaceNormal, isBackface, isBackface2D, cullBackfaces } = require("./BackfaceCulling");
const { ConstitutionalRenderPass, ProbeResult } = require("./ConstitutionalRenderPass");
module.exports = {
    // 4D coordinate system
    Vec4,
    // Torus topology
    generateTorus,
    morphCupToTorus,
    classifyGenus,
    proveCupTorusEquivalence,
    // Z-buffer
    ZBuffer,
    // Backface culling
    computeFaceNormal,
    isBackface,
    isBackface2D,
    cullBackfaces,
    // Constitutional render passes
    ConstitutionalRenderPass,
    ProbeResult,
    // Package metadata
    PACKAGE: {
        name: "@obinexusltd/obix-holo-core",
        version: "0.1.0",
        phonetic: "Oscar Bravo Indigo X-ray — Holographic Core",
        governance: "https://github.com/obinexus/indigo",
        channels: {
            CH_0: "OBSERVE",
            CH_1: "DEFER",
            CH_2: "COLLAPSE"
        }
    }
};
//# sourceMappingURL=index.js.map