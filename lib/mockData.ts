// ─── Mock Data for all pages ───────────────────────────────────────────────
// Replace with Supabase queries once backend is set up.

export const mockUser = {
  id: "u1",
  name: "Dhruba",
  phone: "+91 98765 43210",
  avatar: "D",
  income_this_month: 65000,
};

export const mockBalances = {
  net: 42500,
  owed_to_you: 5200,
  you_owe: 850,
};

export const mockGroups = [
  { id: "g1", name: "Goa Weekend 🏖️",   members: 4, balance: -850,   currency: "₹", settled: false },
  { id: "g2", name: "Apartment 🏠",       members: 3, balance: 0,      currency: "₹", settled: true  },
  { id: "g3", name: "Friday Dinner 🍕",  members: 5, balance: 1200,   currency: "₹", settled: false },
  { id: "g4", name: "Office Trip ✈️",    members: 8, balance: 4000,   currency: "₹", settled: false },
];

export const mockFriends = [
  { id: "f1", name: "Raj Kumar",   avatar: "R", balance:  1500, phone: "+91 91234 56789" },
  { id: "f2", name: "Pooja Sharma",avatar: "P", balance: -850,  phone: "+91 99876 12345" },
  { id: "f3", name: "Arjun Singh", avatar: "A", balance:  3700, phone: "+91 87654 32109" },
  { id: "f4", name: "Naina Gupta", avatar: "N", balance:  0,    phone: "+91 76543 21098" },
];

export type TxType = "expense" | "income" | "settlement";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TxType;
  category: string;
  date: string;
  paid_by?: string;
  group?: string;
  note?: string;
}

export const mockTransactions: Transaction[] = [
  { id: "t1", title: "Salary",             amount: 65000, type: "income",     category: "Income",       date: "2025-04-01", note: "April salary" },
  { id: "t2", title: "Zomato Pizza",       amount: 800,   type: "expense",    category: "Food",         date: "2025-04-09", paid_by: "You", group: "Friday Dinner 🍕" },
  { id: "t3", title: "Raj paid you",       amount: 1500,  type: "settlement", category: "Settlement",   date: "2025-04-08" },
  { id: "t4", title: "Uber Goa",           amount: 1200,  type: "expense",    category: "Travel",       date: "2025-04-07", paid_by: "Pooja Sharma", group: "Goa Weekend 🏖️" },
  { id: "t5", title: "Netflix Sub",        amount: 649,   type: "expense",    category: "Entertainment",date: "2025-04-06" },
  { id: "t6", title: "Freelance Design",   amount: 8000,  type: "income",     category: "Income",       date: "2025-04-05", note: "UI project" },
  { id: "t7", title: "Blinkit Groceries",  amount: 1540,  type: "expense",    category: "Groceries",    date: "2025-04-04", paid_by: "You", group: "Apartment 🏠" },
  { id: "t8", title: "Electricity Bill",   amount: 1250,  type: "expense",    category: "Utilities",    date: "2025-04-03", paid_by: "You", group: "Apartment 🏠" },
];

export const categoryColors: Record<string, string> = {
  Income:        "#10B981",
  Food:          "#F59E0B",
  Travel:        "#3B82F6",
  Entertainment: "#8B5CF6",
  Groceries:     "#EC4899",
  Utilities:     "#14B8A6",
  Settlement:    "#6B7280",
};
