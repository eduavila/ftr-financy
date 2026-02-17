export interface User {
  id: string
  name: string
  email: string
  role?: string
  createdAt?: string
  updatedAt?: string
}


export interface RegisterInput {
  name: string
  email: string
  password: string
}


export interface LoginInput {
  email: string
  password: string
}

export interface UpdateUserInput {
  name?: string
  role?: string
}

export interface UpdateUserResponse {
  updateUser: User
}

// Categorias
export interface Category {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  userId: string;
  transactionCount?: number;
  totalIncomeRegisters: number;
  categoryBalance: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategorySummary {
  categoryCount: number;
  transactionCount: number;
  mostUsedCategory: Category;
}

// Transações

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  date: string;
  description?: string | null;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface FinancialSummary {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
}

export interface GetTransactionsResponse {
  transactions: {
    transactions: Transaction[];
    totalCount: number;
  };
}

export interface GetFinancialSummaryResponse {
  financialSummary: FinancialSummary;
}

export interface ListCategoriesResponse {
  listCategories: Category[];
  listCategoriesSummary: {
    categoryCount: number;
    transactionCount: number;
    mostUsedCategory: Category;
  };
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  name?: string;
}

export interface CreateTransactionInput {
  amount: number;
  type: "INCOME" | "EXPENSE";
  date: string;
  categoryId: string;
  description: string;
}

export interface UpdateTransactionInput {
  amount?: number;
  type?: "INCOME" | "EXPENSE";
  date?: string;
  categoryId?: string;
  description?: string | null;
}

export interface TransactionFilter {
  type?: "INCOME" | "EXPENSE";
  categoryId?: string;
  startDate?: string;
  endDate?: string;
}



