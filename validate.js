function validateClaim(c) {
  const errors = [];
  if (!/^CLM-\d{6}$/.test(c.id)) errors.push("bad id");
  if (!(c.amount > 0)) errors.push("bad amount");
  return { valid: errors.length === 0, errors };
}
module.exports = { validateClaim };
