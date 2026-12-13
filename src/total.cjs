function total(prices, deliveryFee = 0) {
  if (!Array.isArray(prices) || ![...prices, deliveryFee].every(
    value => Number.isSafeInteger(value) && value >= 0)) {
    throw new TypeError('prices and deliveryFee must be nonnegative integer cents');
  }
  const result = prices.reduce((sum, price) => sum + price, deliveryFee);
  if (!Number.isSafeInteger(result)) throw new RangeError('total exceeds safe integer cents');
  return result;
}
module.exports = { total };
