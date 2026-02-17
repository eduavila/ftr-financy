import { CreateCategoryInput, UpdateCategoryInput } from 'src/dtos/input/category.input'
import { prismaClient } from '../../prisma/prisma'

export class CategoryService {
  async create(userId: string, data: CreateCategoryInput) {
    const findUser = await prismaClient.user.findUnique({
      where: {
        id: userId,
      },
    })
    if (!findUser) throw new Error('Usuário não encontrado.')

    const category = await prismaClient.category.create({
      data: {
        userId,
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
      select: {
        id: true,
        title: true,
        description: true,
        icon: true,
        color: true,
        userId: true,
        createdAt: true,
        updatedAt: true,
        user: true
      },
    })

    return {
      ...category,
      transactionCount: 0,
      totalIncomeRegisters: 0,
      categoryBalance: 0
    }
  }

  async updateCategory(id: string, userId: string, data: UpdateCategoryInput) {
    const category = await prismaClient.category.findFirst({
      where: {
        id,
        userId
      }
    })

    if (!category) throw new Error('Categoria não encontrada ou você não tem permissão.')

    const updatedCategory = await prismaClient.category.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
      include: {
        user: true,
        transactions: true,
        _count: {
          select: {
            transactions: true,
          },
        },
      },
    })

    const transactionCount = updatedCategory._count?.transactions ?? 0
    const totalIncomeRegisters = updatedCategory.transactions.filter(tx => tx.type === 'INCOME').length
    const categoryBalance = updatedCategory.transactions.reduce((acc, tx) => {
      return tx.type === 'INCOME' ? acc + tx.amount : acc - tx.amount
    }, 0)

    return {
      ...updatedCategory,
      transactionCount,
      totalIncomeRegisters,
      categoryBalance
    }
  }

  async listCategoriesByUser(userId: string) {
    const categories = await prismaClient.category.findMany({
      where: {
        userId,
      },
      include: {
        user: true,
        transactions: true,
        _count: {
          select: {
            transactions: true,
          },
        },
      },
    })


    return categories.map(category => {
      const transactionCount = category._count?.transactions ?? 0
      const totalIncomeRegisters = category.transactions.filter(tx => tx.type === 'INCOME').length
      const categoryBalance = category.transactions.reduce((acc, tx) => {
        return tx.type === 'INCOME' ? acc + tx.amount : acc - tx.amount
      }, 0)

      return {
        ...category,
        transactionCount,
        totalIncomeRegisters,
        categoryBalance
      }
    })
  }

  async findCategoryById(id: string) {
    return prismaClient.category.findUnique({ where: { id } })
  }

  async deleteCategory(id: string, userId: string) {
    const find = await prismaClient.category.findFirst({
      where: { id, userId },
    })
    if (!find) throw new Error('Categoria não encontrada ou você não tem permissão.')
    return prismaClient.category.delete({ where: { id } })
  }

  async listCategoriesSummaryByUser(userId: string) {

    // Buscar categorias do usuário com contagem de transações e transações para cálculos
    const categories = await prismaClient.category.findMany({
      where: {
        userId,
      },
      include: {
        transactions: true,
        _count: {
          select: {
            transactions: true,
          },
        },
      },
    })

    // Total de transações
    const transactionCount = categories.reduce((acc, category) => acc + category._count.transactions, 0)


    // Categoria mais usada (defensivo)
    const mostUsedCategory = categories.reduce((mostUsed, category) => {
      if (!mostUsed || (category._count?.transactions ?? 0) > (mostUsed._count?.transactions ?? 0)) {
        return category
      }
      return mostUsed
    }, null as (typeof categories[number] | null))

    const mostUsed = mostUsedCategory
      ? {
        id: mostUsedCategory.id,
        title: mostUsedCategory.title,
        description: mostUsedCategory.description ?? '',
        icon: mostUsedCategory.icon ?? '',
        color: mostUsedCategory.color ?? '',
        userId: mostUsedCategory.userId ?? '',
        user: (mostUsedCategory as any).user ?? undefined,
        transactionCount: mostUsedCategory._count?.transactions ?? 0,
        totalIncomeRegisters: mostUsedCategory.transactions.filter(tx => tx.type === 'INCOME').length,
        categoryBalance: mostUsedCategory.transactions.reduce((acc, tx) => {
          return tx.type === 'INCOME' ? acc + tx.amount : acc - tx.amount
        }, 0),
        createdAt: mostUsedCategory.createdAt,
        updatedAt: mostUsedCategory.updatedAt,
      }
      : null

    return {
      categoryCount: categories.length,
      transactionCount: transactionCount,
      mostUsedCategory: mostUsed,
    }
  }
}
