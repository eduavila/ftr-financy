import { prismaClient } from '../../prisma/prisma'
import { CreateTransactionInput, UpdateTransactionInput } from '../dtos/input/transaction.input'

export class TransactionService {
  async createTransaction(data: CreateTransactionInput, userId: string) {
    return prismaClient.transaction.create({
      data: {
        amount: data.amount,
        date: data.date,
        type: data.type as any, // Cast to any to resolve enum type mismatch
        description: data.description,
        categoryId: data.categoryId,
        userId: userId,
      },
      include: {
        category: {
          include: {
            user: true
          }
        },
        user: true
      }
    },)
  }

  async listTransactions() {
    return prismaClient.transaction.findMany()
  }

  async deleteTransaction(id: string, userId: string) {
    const find = await prismaClient.transaction.findFirst({
      where: { id, userId },
    })
    if (!find) throw new Error('Transação não encontrada ou você não tem permissão.')
    return prismaClient.transaction.delete({ where: { id } })
  }

  async findTransactionById(id: string) {
    return prismaClient.transaction.findUnique({ where: { id } })
  }

  async updateTransaction(id: string, userId: string, data: UpdateTransactionInput) {
    const tx = await prismaClient.transaction.findFirst({ where: { id, userId } })
    if (!tx) throw new Error('Transação não encontrada ou você não tem permissão.')

    const updateData: any = {}
    if (data.amount !== undefined) updateData.amount = data.amount
    if (data.date !== undefined) updateData.date = data.date
    if (data.type !== undefined) updateData.type = data.type
    if (data.description !== undefined) updateData.description = data.description
    if (data.categoryId !== undefined) updateData.categoryId = data.categoryId

    return prismaClient.transaction.update({ where: { id }, data: updateData })
  }

  async listTransactionsByUser({
    userId,
    type,
    category,
    search,
    startDate,
    endDate,
    page = 1,
    perPage = 10
  }: {
    userId: string,
    type: string | null,
    category: string | null,
    search: string | null,
    startDate?: Date | null,
    endDate?: Date | null,
    page?: number,
    perPage?: number
  }) {
    let where: any = { userId }
    if (type) where.type = type
    if (category) where.categoryId = category
    if (search) where.description = { contains: search }

    // Add date range filtering
    if (startDate || endDate) {
      where.date = {}
      if (startDate) where.date.gte = startDate
      if (endDate) where.date.lte = endDate
    }

    const skip = (page - 1) * perPage
    const take = perPage

    const [transactions, totalCount] = await Promise.all([
      prismaClient.transaction.findMany({
        where,
        skip,
        take,
        orderBy: {
          date: 'desc'
        },
        include: {
          category: {
            include: {
              user: true
            }
          },
          user: true
        }
      }),
      prismaClient.transaction.count({ where })
    ])

    return {
      transactions,
      totalCount
    }
  }

  async getFinancialSummary(userId: string) {
    const now = new Date()
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)

    const transactions = await prismaClient.transaction.findMany({
      where: { userId }
    })

    const totalBalance = transactions.reduce((acc, tx) => {
      return tx.type === 'INCOME' ? acc + tx.amount : acc - tx.amount
    }, 0)

    const monthlyIncome = transactions
      .filter(tx => tx.type === 'INCOME' && tx.date >= firstDayOfMonth && tx.date <= lastDayOfMonth)
      .reduce((acc, tx) => acc + tx.amount, 0)

    const monthlyExpenses = transactions
      .filter(tx => tx.type === 'EXPENSE' && tx.date >= firstDayOfMonth && tx.date <= lastDayOfMonth)
      .reduce((acc, tx) => acc + tx.amount, 0)

    return {
      totalBalance,
      monthlyIncome,
      monthlyExpenses
    }
  }
}

