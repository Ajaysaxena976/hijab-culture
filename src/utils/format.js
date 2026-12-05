export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function formatMoney(amount) {
  return (
    'Rs' +
    Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
