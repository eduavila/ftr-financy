import { PREDEFINED_COLORS } from "@/schemas/category";
import * as LucideIcons from "lucide-react";
import { LucideIcon } from "lucide-react";

export const getColorScheme = (color: string): { bg: string; text: string } => {
    return PREDEFINED_COLORS.find((c) => c.value === color) || { bg: "bg-gray-100", text: "text-gray-700" };
};

export const CategoryIcon = ({ iconName, color }: { iconName: string, color: string }) => {
    const colorScheme = getColorScheme(color);

    const props = { className: "w-5 h-5", style: { color } };

    const Icon = (LucideIcons as any)[iconName] as LucideIcon;

    return <div className={`w-10 h-10 rounded-xl ${colorScheme.bg} flex items-center justify-center shrink-0`}>
        <Icon {...props} />
    </div>
};
