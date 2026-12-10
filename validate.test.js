const test = require("node:test");
const assert = require("node:assert");
const { validateClaim } = require("./validate");

test("accepts a valid claim", () => {
  assert.ok(validateClaim({id: "CLM-123456", amount: 250}).valid);
});

test("rejects a bad id", () => {
  assert.ok(!validateClaim({ id: "123", amount: 250 }). valid);
})

test("rejects amounts over 100000", () => {
  asserts.ok(!validateClaim({id: "CLM-123456", amount: 150000}).valid);
})
