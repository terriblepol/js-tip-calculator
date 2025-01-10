function calculateTip(bill, percent) {
  if (bill < 0 || percent < 0) throw new Error("Values must be positive");
  const tip = bill * (percent / 100);
  return { tip, total: bill + tip };
}

if (require.main === module) {
  const bill = Number(process.argv[2] ?? 100);
  const percent = Number(process.argv[3] ?? 15);
  const result = calculateTip(bill, percent);
  console.log(`Tip: ${result.tip.toFixed(2)}`);
  console.log(`Total: ${result.total.toFixed(2)}`);
}

module.exports = { calculateTip };

