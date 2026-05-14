export const stats = {
  gold: 1291.94,
  silver: 9999991.983,
  cash: 127400,
  bankTotal: 2909925,
};

export const parties = [
  { id: 1, name: "Rajesh Jewellers", balance: 245000, gold: 120.5, silver: 4500, soda: 12, billSoda: 8, cashSoda: 4 },
  { id: 2, name: "Mehta Bullion", balance: 187500, gold: 89.2, silver: 3200, soda: 10, billSoda: 7, cashSoda: 3 },
  { id: 3, name: "Sharma Gold House", balance: 432100, gold: 210.8, silver: 8900, soda: 18, billSoda: 12, cashSoda: 6 },
  { id: 4, name: "Patel & Sons", balance: 98700, gold: 45.6, silver: 1800, soda: 6, billSoda: 4, cashSoda: 2 },
  { id: 5, name: "Royal Silver Mart", balance: 312400, gold: 0, silver: 12500, soda: 14, billSoda: 9, cashSoda: 5 },
  { id: 6, name: "Kumar Traders", balance: 156800, gold: 78.3, silver: 2900, soda: 9, billSoda: 6, cashSoda: 3 },
  { id: 7, name: "Goldline Co.", balance: 521000, gold: 256.4, silver: 10800, soda: 22, billSoda: 15, cashSoda: 7 },
  { id: 8, name: "Laxmi Bullion", balance: 76200, gold: 32.1, silver: 1200, soda: 5, billSoda: 3, cashSoda: 2 },
];

export const banks = [
  { id: 1, name: "HDFC Bank — 4521", balance: 850000, type: "Current" },
  { id: 2, name: "ICICI Bank — 7833", balance: 645000, type: "Savings" },
  { id: 3, name: "Axis Bank — 1109", balance: 1234925, type: "Current" },
  { id: 4, name: "SBI — 9023", balance: 180000, type: "Savings" },
];

export const items = [
  { id: 1, name: "22K Gold Bar", category: "Gold", stock: 145.6, unit: "g", rate: 6420 },
  { id: 2, name: "24K Gold Coin 10g", category: "Gold", stock: 32, unit: "pcs", rate: 71200 },
  { id: 3, name: "Silver Bar 1kg", category: "Silver", stock: 98, unit: "pcs", rate: 84500 },
  { id: 4, name: "Silver Granules", category: "Silver", stock: 4520, unit: "g", rate: 86 },
  { id: 5, name: "Gold Chain 24K", category: "Gold", stock: 18, unit: "pcs", rate: 52000 },
];

export const transactions = [
  { id: "TXN-2401", date: "2026-05-04", party: "Rajesh Jewellers", type: "Receipt", mode: "Bank", amount: 125000 },
  { id: "TXN-2402", date: "2026-05-04", party: "Mehta Bullion", type: "Payment", mode: "Cash", amount: 48000 },
  { id: "TXN-2403", date: "2026-05-03", party: "Sharma Gold House", type: "Receipt", mode: "Bank", amount: 215000 },
  { id: "TXN-2404", date: "2026-05-03", party: "Royal Silver Mart", type: "Receipt", mode: "Cash", amount: 32000 },
  { id: "TXN-2405", date: "2026-05-02", party: "Goldline Co.", type: "Payment", mode: "Bank", amount: 410000 },
  { id: "TXN-2406", date: "2026-05-02", party: "Kumar Traders", type: "Receipt", mode: "Bank", amount: 87000 },
  { id: "TXN-2407", date: "2026-05-01", party: "Patel & Sons", type: "Payment", mode: "Cash", amount: 25000 },
];

export const sodaEntries = [
  { id: "SD-501", date: "2026-05-04", party: "Rajesh Jewellers", item: "22K Gold Bar", qty: 50, rate: 6420, total: 321000 },
  { id: "SD-502", date: "2026-05-04", party: "Mehta Bullion", item: "Silver Bar 1kg", qty: 5, rate: 84500, total: 422500 },
  { id: "SD-503", date: "2026-05-03", party: "Sharma Gold House", item: "24K Gold Coin 10g", qty: 8, rate: 71200, total: 569600 },
  { id: "SD-504", date: "2026-05-03", party: "Royal Silver Mart", item: "Silver Granules", qty: 1200, rate: 86, total: 103200 },
  { id: "SD-505", date: "2026-05-02", party: "Goldline Co.", item: "Gold Chain 24K", qty: 4, rate: 52000, total: 208000 },
];

export const transfers = [
  { id: "RT-101", date: "2026-05-04", from: "Main Vault", to: "Branch A", item: "Rani", qty: 25, unit: "g" },
  { id: "RT-102", date: "2026-05-03", from: "Branch B", to: "Main Vault", item: "Rani", qty: 18, unit: "g" },
  { id: "RT-103", date: "2026-05-02", from: "Main Vault", to: "Branch C", item: "Rani", qty: 42, unit: "g" },
];

export const rupuTransfers = [
  { id: "RU-201", date: "2026-05-04", from: "Main Vault", to: "Workshop", item: "Rupu", qty: 580, unit: "g" },
  { id: "RU-202", date: "2026-05-03", from: "Workshop", to: "Main Vault", item: "Rupu", qty: 320, unit: "g" },
];

export const havaalo = [
  { id: "HV-301", date: "2026-05-04", party: "Rajesh Jewellers", description: "Gold transfer in", amount: 145000 },
  { id: "HV-302", date: "2026-05-03", party: "Mehta Bullion", description: "Silver settlement", amount: 89000 },
  { id: "HV-303", date: "2026-05-02", party: "Sharma Gold House", description: "Advance against bullion", amount: 215000 },
];

export const tdsRecords = [
  { id: "TDS-01", party: "Rajesh Jewellers", section: "194Q", amount: 12500, tds: 125, date: "2026-04-30" },
  { id: "TDS-02", party: "Sharma Gold House", section: "194Q", amount: 21500, tds: 215, date: "2026-04-30" },
  { id: "TDS-03", party: "Goldline Co.", section: "194Q", amount: 41000, tds: 410, date: "2026-04-30" },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);
export const formatNum = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 3 }).format(n);
