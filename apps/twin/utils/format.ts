export function shortenAddress(address: string, chars = 4): string {
  if (!address) return '';

  const prefix = address.slice(0, 2 + chars);
  const suffix = address.slice(-chars);

  return `${prefix}...${suffix}`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString('en-US').replace(/,/g, ' ');
}
