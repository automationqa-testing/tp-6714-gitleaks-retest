function add(a, b) {
  return a + b;
}

function clamp(value, low, high) {
  if (value < low) return low;
  return value > high ? high : value;
}

module.exports = { add, clamp };
