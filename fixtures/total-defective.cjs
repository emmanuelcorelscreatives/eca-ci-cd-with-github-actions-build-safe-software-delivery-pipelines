// Lesson 33 original defect: fee is deliberately omitted. Never import in release code.
exports.total = (prices, deliveryFee = 0) => prices.reduce((sum, price) => sum + price, 0);
