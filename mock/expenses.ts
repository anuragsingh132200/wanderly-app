export type Expense = {
  id: string;
  title: string;
  amount: number;
  payer: string;
  participants: string[];
};

export const EXPENSES: Expense[] = [
  { id: 'e1', title: 'Groceries', amount: 42.5, payer: 'Morgan', participants: ['Morgan','Anna','Raj'] },
  { id: 'e2', title: 'Gas', amount: 28, payer: 'Raj', participants: ['Raj','Morgan'] },
];


