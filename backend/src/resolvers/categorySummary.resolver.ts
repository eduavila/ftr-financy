import { Query, Resolver, UseMiddleware } from 'type-graphql'
import { CategoryService } from '../services/category.service'
import { GqlUser } from '../graphql/decorators/user.decorator'
import { UserModel } from '../models/user.model'
import { IsAuth } from '../middlewares/auth.middleware'
import { CategorySummaryModel } from 'src/models/categorySummary.model'

@Resolver(() => CategorySummaryModel)
@UseMiddleware(IsAuth)
export class CategorySummaryResolver {

  private categoryService = new CategoryService()

  @Query(() => CategorySummaryModel)
  async listCategoriesSummary(@GqlUser() user: UserModel): Promise<CategorySummaryModel> {
    return this.categoryService.listCategoriesSummaryByUser(user.id)
  }
}
