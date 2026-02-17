import {
  Arg,
  FieldResolver,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
  UseMiddleware,
} from 'type-graphql'

import { CreateTransactionInput, UpdateTransactionInput, TransactionFilter } from '../dtos/input/transaction.input'
import { TransactionService } from '../services/transaction.service'
import { UserService } from '../services/user.service'
import { CategoryService } from '../services/category.service'
import { GqlUser } from '../graphql/decorators/user.decorator'
import { IsAuth } from '../middlewares/auth.middleware'
import { UserModel } from '../models/user.model'
import { CategoryModel } from '../models/category.model'
import { TransactionModel, PaginatedTransactions } from '../models/transaction.model'
import { FinancialSummaryModel } from '../models/financialSummary.model'

@Resolver(() => TransactionModel)
@UseMiddleware(IsAuth)
export class TransactionResolver {
  private transactionService = new TransactionService()
  private userService = new UserService()
  private categoryService = new CategoryService()

  @Mutation(() => TransactionModel)
  async createTransaction(
    @Arg('data', () => CreateTransactionInput) data: CreateTransactionInput,
    @GqlUser() user: UserModel
  ): Promise<TransactionModel> {
    return this.transactionService.createTransaction(data, user.id) as any;
  }

  @Mutation(() => TransactionModel)
  async updateTransaction(
    @Arg('data', () => UpdateTransactionInput) data: UpdateTransactionInput,
    @Arg('id', () => String) id: string,
    @GqlUser() user: UserModel
  ): Promise<TransactionModel> {
    return this.transactionService.updateTransaction(id, user.id, data) as any
  }

  @Mutation(() => Boolean)
  async deleteTransaction(
    @Arg('id', () => String) id: string,
    @GqlUser() user: UserModel
  ): Promise<boolean> {
    await this.transactionService.deleteTransaction(id, user.id)
    return true
  }

  @Query(() => PaginatedTransactions)
  async listTransactions(
    @GqlUser() user: UserModel,
    @Arg('filter', () => TransactionFilter, { nullable: true }) filter: TransactionFilter | null = null,
    @Arg('page', () => Int, { defaultValue: 1 }) page: number = 1,
    @Arg('perPage', () => Int, { defaultValue: 10 }) perPage: number = 10
  ): Promise<PaginatedTransactions> {

    return this.transactionService.listTransactionsByUser({
      userId: user.id,
      type: filter?.type ?? null,
      category: filter?.categoryId ?? null,
      search: filter?.search ?? null,
      startDate: filter?.startDate ?? null,
      endDate: filter?.endDate ?? null,
      page,
      perPage
    }) as any
  }

  @Query(() => FinancialSummaryModel)
  async financialSummary(@GqlUser() user: UserModel): Promise<FinancialSummaryModel> {
    return this.transactionService.getFinancialSummary(user.id)
  }

  @FieldResolver(() => UserModel)
  async user(@Root() transaction: TransactionModel): Promise<UserModel> {
    return this.userService.findUser(transaction.userId) as Promise<UserModel>
  }

  @FieldResolver(() => CategoryModel)
  async category(@Root() transaction: TransactionModel): Promise<CategoryModel> {
    return this.categoryService.findCategoryById(transaction.categoryId) as Promise<CategoryModel>
  }
}
