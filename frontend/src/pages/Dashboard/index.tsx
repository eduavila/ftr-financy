import Navbar from "@/components/Navbar";
import { Wallet, CircleArrowUp, CircleArrowDown, ChevronRight, Loader2, Plus, Link } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@apollo/client/react";
import { GET_FINANCIAL_SUMMARY, GET_TRANSACTIONS } from "@/lib/graphql/queries/transactions";
import { LIST_CATEGORIES } from "@/lib/graphql/queries/categories";
import { Transaction, Category, GetFinancialSummaryResponse, GetTransactionsResponse, ListCategoriesResponse } from "@/types";
import { CategoryIcon, getColorScheme } from "../../components/ui/category-icon";
import { Button } from "@/components/ui/button";

const categoryColorMap: Record<string, { bg: string; text: string }> = {
    green: { bg: "bg-[#e0fae9]", text: "text-green-700" },
    blue: { bg: "bg-blue-100", text: "text-blue-700" },
    purple: { bg: "bg-purple-100", text: "text-purple-700" },
    orange: { bg: "bg-orange-100", text: "text-orange-700" },
    pink: { bg: "bg-pink-100", text: "text-pink-700" },
    yellow: { bg: "bg-[#f7f3c9]", text: "text-yellow-700" },
};

export default function DashboardPage() {
    const [, setLocation] = useLocation();

    const { data: summaryData, loading: summaryLoading } = useQuery<GetFinancialSummaryResponse>(GET_FINANCIAL_SUMMARY);
    const { data: transactionsData, loading: transactionsLoading } = useQuery<GetTransactionsResponse>(GET_TRANSACTIONS, {
        variables: { perPage: 5, page: 1 },
    });
    const { data: categoriesData, loading: categoriesLoading } = useQuery<ListCategoriesResponse>(LIST_CATEGORIES);

    const totalBalance = summaryData?.financialSummary?.totalBalance ?? 0;
    const monthlyIncome = summaryData?.financialSummary?.monthlyIncome ?? 0;
    const monthlyExpenses = summaryData?.financialSummary?.monthlyExpenses ?? 0;

    const recentTransactions = transactionsData?.transactions?.transactions ?? [];
    const categories: Category[] = categoriesData?.listCategories ?? [];

    const isLoading = summaryLoading || transactionsLoading || categoriesLoading;

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center justify-center">
                <Loader2 className="w-8 h-8 text-[#1e6e42] animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Navbar />

            <main className="flex-1 p-4 sm:p-8 lg:p-12">
                <div className="max-w-[1280px] mx-auto flex flex-col gap-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Total Balance */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <Wallet className="w-5 h-5 text-purple-500" />
                                <span className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    Saldo total
                                </span>
                            </div>
                            <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter']">
                                R$ {totalBalance.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </div>
                        </div>

                        {/* Monthly Income */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <CircleArrowUp className="w-5 h-5 text-green-500" />
                                <span className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    Receitas do mês
                                </span>
                            </div>
                            <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter']">
                                R$ {monthlyIncome.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </div>
                        </div>

                        {/* Monthly Expenses */}
                        <div className="p-4 sm:p-6 bg-white rounded-xl border border-gray-200 flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <CircleArrowDown className="w-5 h-5 text-red-500" />
                                <span className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    Despesas do mês
                                </span>
                            </div>
                            <div className="text-gray-900 text-xl sm:text-2xl lg:text-[28px] font-bold font-['Inter']">
                                R$ {monthlyExpenses.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Recent Transactions and Category Expenses */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Recent Transactions */}
                        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
                            {/* Header */}
                            <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex justify-between items-center">
                                <span className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    Transações recentes
                                </span>
                                <button
                                    onClick={() => setLocation("/transactions")}
                                    className="flex items-center gap-1 text-[#1e6e42] text-sm font-medium font-['Inter'] hover:underline"
                                >
                                    Ver todas
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Transactions List */}
                            <div className="flex flex-col overflow-x-auto min-h-[400px]">
                                {recentTransactions.length > 0 ? (
                                    recentTransactions.map((transaction: Transaction) => {
                                        const colorScheme = getColorScheme(transaction.category.color);

                                        const date = new Date(transaction.date);
                                        const formattedDate = date.toLocaleDateString("pt-BR", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "2-digit",
                                        });

                                        return (
                                            <div
                                                key={transaction.id}
                                                className="border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center hover:bg-gray-50 transition-colors p-4 sm:p-0"
                                            >
                                                <div className="flex-1 flex items-center gap-4 py-4 sm:py-0 sm:h-20 px-4 sm:px-6">
                                                    <CategoryIcon
                                                        iconName={transaction.category.icon}
                                                        color={transaction.category.color}
                                                    />
                                                    <div className="flex flex-col gap-0.5">
                                                        <div className="text-gray-900 text-sm sm:text-base font-semibold font-['Inter']">
                                                            {transaction.description}
                                                        </div>
                                                        <div className="text-gray-500 text-xs sm:text-sm font-normal font-['Inter']">
                                                            {formattedDate}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Category */}
                                                <div className="hidden sm:flex h-20 items-center justify-center">
                                                    <div
                                                        className={`px-3 py-1 ${colorScheme.bg} rounded-[999px] flex items-center w-fit`}
                                                    >
                                                        <span className={`${colorScheme.text} text-xs font-medium font-['Inter']`}>
                                                            {transaction.category?.title}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Amount */}
                                                <div className="w-full sm:w-48 sm:h-20 px-4 sm:px-6 flex items-center justify-between sm:justify-end gap-3">
                                                    <span className="text-gray-600 text-xs sm:hidden font-medium">Valor:</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-gray-900 text-sm sm:text-base font-bold font-['Inter']">
                                                            {transaction.type === "INCOME" ? "+" : "-"} R${" "}
                                                            {transaction.amount.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                                                        </span>
                                                        {transaction.type === "INCOME" ? (
                                                            <CircleArrowUp className="w-5 h-5 text-green-500" />
                                                        ) : (
                                                            <CircleArrowDown className="w-5 h-5 text-red-500" />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
                                        <p>Nenhuma transação encontrada.</p>
                                    </div>
                                )}

                                <div className="py-4 flex items-center justify-center">
                                    <button
                                        onClick={() => setLocation("/transactions")}
                                        className="flex items-center gap-2 text-[#1e6e42] text-sm font-semibold font-['Inter'] hover:opacity-80 transition-opacity"
                                    >
                                        <Plus className="w-5 h-5" />
                                        Nova transação
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Category Expenses Sidebar */}
                        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden h-fit">
                            <div className="px-4 sm:px-6 py-5 border-b border-gray-200">
                                <span className="text-gray-500 text-xs font-medium font-['Inter'] uppercase">
                                    Gastos por categoria
                                </span>
                            </div>
                            <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 min-h-[300px]">
                                {categories.length > 0 ? (
                                    categories.map((item) => {
                                        const colorScheme = getColorScheme(item.color);

                                        return (
                                            <div key={item.id} className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                                                {/* <div className={`px-3 py-1 ${colorScheme.bg} rounded-[999px] flex-shrink-0`}>
                                                    <span className={`text-xs font-medium font-['Inter'] ${colorScheme.text}`}>
                                                        {item.title}
                                                    </span>
                                                </div> */}
                                                <div
                                                    className={`px-3 py-1 ${colorScheme.bg} rounded-[999px] flex items-center w-fit`}
                                                >
                                                    <span className={`${colorScheme.text} text-xs font-medium font-['Inter']`}>
                                                        {item.title}
                                                    </span>
                                                </div>
                                                <span className="flex-1 text-right text-gray-600 text-xs sm:text-sm font-normal font-['Inter']">
                                                    {item.transactionCount || 0} itens
                                                </span>
                                                <span className="w-full sm:w-[88px] text-right text-gray-900 text-xs sm:text-sm font-semibold font-['Inter']">
                                                    R$ {(item.categoryBalance || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                                                </span>
                                            </div>
                                        )
                                    })
                                ) : (
                                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                                        <p>Sem categorias.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
