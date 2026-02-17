import { PREDEFINED_COLORS } from "@/schemas/category"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRelativeDate(date: Date | string): string {
  const now = new Date()
  const past = new Date(date)
  const diffInMs = now.getTime() - past.getTime()
  const diffInSeconds = Math.floor(diffInMs / 1000)
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInSeconds < 60) {
    return "Agora"
  }

  if (diffInMinutes < 60) {
    return `Há ${diffInMinutes} ${diffInMinutes === 1 ? "minuto" : "minutos"}`
  }

  if (diffInHours < 24) {
    return `Há ${diffInHours} ${diffInHours === 1 ? "hora" : "horas"}`
  }

  if (diffInDays === 1) {
    return "Ontem"
  }

  return `Há ${diffInDays} ${diffInDays === 1 ? "dia" : "dias"}`
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function parseCurrency(value: string) {
  const rawValue = value.replace(/\D/g, "");
  return Number(rawValue) / 100;
}


const formatDateToYYYYMMDD = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Converte periodo para data inicial e final
export const periodToDateRange = (period: string) => {
  if (period === "all") return { startDate: null, endDate: null };

  const [month, year] = period.split('-').map(Number);
  const startDate = new Date(year, month - 1, 1, 0, 0, 0);
  const endDate = new Date(year, month, 0, 23, 59, 59);

  return {
    startDate: formatDateToYYYYMMDD(startDate),
    endDate: formatDateToYYYYMMDD(endDate)
  };
};

// Gerar lista de periodo
export const generatePeriodOptions = () => {
  const options = [];
  const now = new Date();

  for (let i = 0; i <= 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const value = `${month}-${year}`;

    const monthNames = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const label = `${monthNames[date.getMonth()]} / ${year}`;

    options.push({ value, label });
  }

  return options;
};

export const getColorScheme = (color: string): { bg: string; text: string } => {
  return PREDEFINED_COLORS.find((c) => c.value === color) || { bg: "bg-gray-100", text: "text-gray-700" };
};


export const getDefaultPeriod = () => {
  const currentMonth = new Date();
  return `${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${currentMonth.getFullYear()}`;
};
