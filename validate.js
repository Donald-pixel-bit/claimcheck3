function validateClaim(c) {
  const errors = [];
  if (!/^CLM-\d{6}$/.test(c.id)) errors.push("bad id");
  if (!(c.amount > 0)) errors.push("bad amount");
  if (c.amount > 100000) errors.push("over limit");
  return { valid: errors.length === 0, errors };
}
module.exports = { validateClaim };
