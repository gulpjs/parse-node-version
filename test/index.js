import { describe, it } from "node:test";

import parseNodeVersion from "../index.js";

describe("parseNodeVersion", function () {
  it("takes process.version and returns all numbers", function (t) {
    const nodeVersion = parseNodeVersion(process.version);
    t.assert.strictEqual(typeof nodeVersion.major, "number");
    t.assert.strictEqual(typeof nodeVersion.minor, "number");
    t.assert.strictEqual(typeof nodeVersion.patch, "number");
  });

  it("takes any string formatted like a v8.8.8 and returns all numbers", function (t) {
    const nodeVersion = parseNodeVersion("v8.8.8");
    t.assert.strictEqual(nodeVersion.major, 8);
    t.assert.strictEqual(nodeVersion.minor, 8);
    t.assert.strictEqual(nodeVersion.patch, 8);
  });

  it("throws if given an invalid version", function (t) {
    function invalid() {
      parseNodeVersion("8.8.8");
    }

    t.assert.throws(invalid, {
      message: "Unable to parse: 8.8.8",
    });
  });

  it("matches on exactly the version - it cannot be padded", function (t) {
    function invalid() {
      parseNodeVersion("vv8.8.8");
    }

    t.assert.throws(invalid, {
      message: "Unable to parse: vv8.8.8",
    });
  });

  it("only matches 2 digits in any position", function (t) {
    function invalid() {
      parseNodeVersion("v8.111.8");
    }

    t.assert.throws(invalid, {
      message: "Unable to parse: v8.111.8",
    });
  });

  it("always returns strings if no pre-release or build metadata", function (t) {
    const nodeVersion = parseNodeVersion(process.version);
    t.assert.strictEqual(typeof nodeVersion.pre, "string");
    t.assert.strictEqual(nodeVersion.pre, "");
    t.assert.strictEqual(typeof nodeVersion.build, "string");
    t.assert.strictEqual(nodeVersion.build, "");
  });

  it("matches pre-release label with single identifier", function (t) {
    const nodeVersion = parseNodeVersion("v1.2.3-alpha");
    t.assert.strictEqual(nodeVersion.pre, "alpha");
  });

  it("matches pre-release label with multiple identifiers", function (t) {
    const nodeVersion = parseNodeVersion("v1.2.3-x.7.z.92");
    t.assert.strictEqual(nodeVersion.pre, "x.7.z.92");
  });

  it("matches pre-release label with dashes", function (t) {
    const nodeVersion = parseNodeVersion("v1.2.3-x-7-z.92");
    t.assert.strictEqual(nodeVersion.pre, "x-7-z.92");
  });

  it("matches build metadata", function (t) {
    const nodeVersion = parseNodeVersion("v10.15.0+0-b20181231T20014594");
    t.assert.strictEqual(nodeVersion.build, "0-b20181231T20014594");
  });

  it("matches pre-release label and build metadata", function (t) {
    const nodeVersion = parseNodeVersion("v1.0.0-beta+exp.sha.5114f85");
    t.assert.strictEqual(nodeVersion.pre, "beta");
    t.assert.strictEqual(nodeVersion.build, "exp.sha.5114f85");
  });
});
