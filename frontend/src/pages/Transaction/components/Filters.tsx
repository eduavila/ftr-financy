import { generatePeriodOptions } from "@/lib/utils";
import { Category } from "@/types";
import { Search } from "lucide-react";

export const Filters = ({
    filters,
    setFilters,
    page,
    setPage,
    categories
}: {
    filters: any;
    setFilters: any;
    page: number;
    setPage: any;
    categories: Category[];
}) => {
    const periodOptions = generatePeriodOptions();

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-end">
            {/* Search */}
            <div className="flex-1 min-w-[200px]">
                <label className="text-gray-700 text-sm font-semibold block mb-2">Buscar</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar por descrição"
                        value={filters.search}
                        onChange={(e) => {
                            setFilters({ ...filters, search: e.target.value });
                            setPage(1);
                        }}
                        className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:outline-none"
                    />
                </div>
            </div>

            {/* Type Filter */}
            <div className="w-[180px]">
                <label className="text-gray-700 text-sm font-semibold block mb-2">Tipo</label>
                <select
                    value={filters.type}
                    onChange={(e) => {
                        setFilters({ ...filters, type: e.target.value });
                        setPage(1);
                    }}
                    className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:outline-none"
                >
                    <option value="all">Todos</option>
                    <option value="INCOME">Entrada</option>
                    <option value="EXPENSE">Saída</option>
                </select>
            </div>

            {/* Category Filter */}
            <div className="w-[200px]">
                <label className="text-gray-700 text-sm font-semibold block mb-2">Categoria</label>
                <select
                    value={filters.category}
                    onChange={(e) => {
                        setFilters({ ...filters, category: e.target.value });
                        setPage(1);
                    }}
                    className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:outline-none"
                >
                    <option value="all">Todas</option>
                    {categories.map((cat: Category) => (
                        <option key={cat.id} value={cat.id}>{cat.title}</option>
                    ))}
                </select>
            </div>

            {/* Period Filter */}
            <div className="w-[200px]">
                <label className="text-gray-700 text-sm font-semibold block mb-2">Período</label>
                <select
                    value={filters.period}
                    onChange={(e) => {
                        setFilters({ ...filters, period: e.target.value });
                        setPage(1);
                    }}
                    className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:outline-none"
                >
                    <option value="all">Todos os períodos</option>
                    {periodOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}