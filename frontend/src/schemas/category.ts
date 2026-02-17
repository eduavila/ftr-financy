import { z } from "zod";

// Schema para criar uma nova categoria
export const createCategorySchema = z.object({
  title: z
    .string()
    .min(1, "Título é obrigatório")
    .min(2, "Título deve ter no mínimo 2 caracteres")
    .max(50, "Título não pode ter mais de 50 caracteres"),
  description: z
    .string()
    .max(200, "Descrição não pode ter mais de 200 caracteres")
    .optional(),
  icon: z.string().min(1, "Ícone é obrigatório"),
  color: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i, "Cor deve ser um código hexadecimal válido (ex: #FF5733)"),
});

// Schema para atualizar uma categoria
export const updateCategorySchema = createCategorySchema.partial();

// Tipos TypeScript derivados dos schemas
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

// Cores predefinidas para facilitar a seleção (seguindo a imagem)
export const PREDEFINED_COLORS = [
  { name: "Verde", value: "#10B981", bg: "bg-[#e0fae9]", text: "text-green-700" },
  { name: "Azul", value: "#3B82F6", bg: "bg-blue-100", text: "text-blue-700" },
  { name: "Roxo", value: "#A855F7", bg: "bg-purple-100", text: "text-purple-700" },
  { name: "Pink", value: "#E11D48", bg: "bg-pink-100", text: "text-pink-700" },
  { name: "Vermelho", value: "#EF4444", bg: "bg-red-100", text: "text-red-700" },
  { name: "Laranja", value: "#F97316", bg: "bg-orange-100", text: "text-orange-700" },
  { name: "Dourado", value: "#D97706", bg: "bg-yellow-100", text: "text-yellow-700" },
];


export const PREDEFINED_ICONS = [
  "Briefcase",
  "Car",
  "Heart",
  "PiggyBank",
  "ShoppingCart",
  "Ticket",
  "ShoppingBag",
  "Utensils",
  "PawPrint",
  "Home",
  "Gift",
  "Dumbbell",
  "Book",
  "ShoppingBasket",
  "Contact",
  "Receipt",
];
