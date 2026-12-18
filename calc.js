function getTotal(price, qty, taxRate = 0.1) {
  const sub = price * qty;
  return Number((sub * (1 + taxRate)).toFixed(2));
}

module.exports = {getTotal};
