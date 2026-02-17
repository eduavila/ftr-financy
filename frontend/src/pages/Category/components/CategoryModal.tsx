import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCategorySchema, CreateCategoryInput, PREDEFINED_COLORS, PREDEFINED_ICONS } from "@/schemas/category";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import * as LucideIcons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateCategoryInput) => void;
  isLoading?: boolean;
  title?: string;
  defaultValues?: Partial<CreateCategoryInput>;
}

export function CategoryModal({
  open,
  onOpenChange,
  onSubmit,
  isLoading = false,
  title = "Nova categoria",
  defaultValues,
}: CategoryModalProps) {

  const [selectedColor, setSelectedColor] = useState(defaultValues?.color || PREDEFINED_COLORS[0].value);
  const [selectedIcon, setSelectedIcon] = useState(defaultValues?.icon || PREDEFINED_ICONS[0]);

  const form = useForm<CreateCategoryInput>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      color: PREDEFINED_COLORS[0].value,
      icon: PREDEFINED_ICONS[0],
      ...defaultValues,
    },
  });

  useEffect(() => {
    form.reset({
      color: defaultValues?.color || PREDEFINED_COLORS[0].value,
      icon: defaultValues?.icon || PREDEFINED_ICONS[0],
      title: defaultValues?.title || '',
      description: defaultValues?.description || '',
    });

    setSelectedColor(defaultValues?.color || PREDEFINED_COLORS[0].value);
    setSelectedIcon(defaultValues?.icon || PREDEFINED_ICONS[0]);
  }, [defaultValues])

  const handleSubmit = (data: CreateCategoryInput) => {
    onSubmit(data);
    form.reset();
    setSelectedColor(PREDEFINED_COLORS[0].value);
    setSelectedIcon(PREDEFINED_ICONS[0]);
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    form.setValue("color", color);
  };

  const handleIconSelect = (iconName: string) => {
    setSelectedIcon(iconName);
    form.setValue("icon", iconName);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Organize suas transações com categorias
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Título</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex. Alimentação"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Descrição da categoria"
                      {...field}
                    />
                  </FormControl>
                  <span className="text-[10px] text-slate-400 font-medium ml-1 mt-1 block">Opcional</span>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="icon"
              render={() => (
                <FormItem className="space-y-3">
                  <FormLabel>Ícone</FormLabel>
                  <div className="grid grid-cols-8 gap-2">
                    {PREDEFINED_ICONS.map((iconName) => {
                      const Icon = (LucideIcons as any)[iconName] as LucideIcon;
                      return (
                        <button
                          key={iconName}
                          type="button"
                          onClick={() => handleIconSelect(iconName)}
                          className={cn(
                            "flex items-center justify-center aspect-square rounded-lg border transition-all",
                            selectedIcon === iconName
                              ? "border-[#10B981] bg-white text-[#1e293b]"
                              : "border-slate-200 hover:border-slate-300 bg-white text-slate-500"
                          )}
                        >
                          {Icon && <Icon className="w-5 h-5" strokeWidth={1.5} />}
                        </button>
                      );
                    })}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="color"
              render={() => (
                <FormItem className="space-y-3">
                  <FormLabel>Cor</FormLabel>
                  <div className="grid grid-cols-7 gap-2">
                    {PREDEFINED_COLORS.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => handleColorSelect(color.value)}
                        className={cn(
                          "aspect-square rounded-lg transition-all border-2",
                          selectedColor === color.value
                            ? "border-emerald-500 ring-2 ring-emerald-100 ring-offset-0"
                            : "border-transparent"
                        )}
                        style={{ backgroundColor: color.value }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? "Salvando..." : "Salvar"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
