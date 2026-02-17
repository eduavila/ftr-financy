import { Arg, FieldResolver, Mutation, Query, Resolver, Root, UseMiddleware } from 'type-graphql'
import { CreateCategoryInput } from '../dtos/input/category.input'
import { CategoryService } from '../services/category.service'
import { GqlUser } from '../graphql/decorators/user.decorator'
import { UserModel } from '../models/user.model'
import { UserService } from '../services/user.service'
import { IsAuth } from '../middlewares/auth.middleware'
import { CategoryModel } from 'src/models/category.model'

@Resolver(() => CategoryModel)
@UseMiddleware(IsAuth)
export class CategoryResolver {

  private categoryService = new CategoryService()
  private userService = new UserService()

  @Query(() => [CategoryModel])
  async listCategories(@GqlUser() user: UserModel): Promise<CategoryModel[]> {
    const categories = await this.categoryService.listCategoriesByUser(user.id)
    return categories.map(category => ({
      ...category,
      transactionCount: category.transactionCount,
      totalIncomeRegisters: category.totalIncomeRegisters,
      categoryBalance: category.categoryBalance
    }))
  }

  @Mutation(() => CategoryModel)
  async createCategory(
    @Arg('data', () => CreateCategoryInput) data: CreateCategoryInput,
    @GqlUser() user: UserModel
  ): Promise<CategoryModel> {
    const category = await this.categoryService.create(user.id, data)
    return category as CategoryModel
  }

  @Mutation(() => CategoryModel)
  async updateCategory(
    @Arg('id', () => String) id: string,
    @Arg('data', () => CreateCategoryInput) data: CreateCategoryInput,
    @GqlUser() user: UserModel
  ): Promise<CategoryModel> {
    const category = await this.categoryService.updateCategory(id, user.id, data)
    return category as CategoryModel
  }

  @Mutation(() => Boolean)
  async deleteCategory(
    @Arg('id', () => String) id: string,
    @GqlUser() user: UserModel
  ): Promise<boolean> {
    return this.categoryService.deleteCategory(id, user.id).then(() => true)
  }

  @FieldResolver(() => UserModel)
  async user(@Root() category: CategoryModel): Promise<UserModel> {
    return this.userService.findUser(category.userId) as Promise<UserModel>
  }
}
