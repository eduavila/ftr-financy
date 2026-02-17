import { Field, ObjectType } from 'type-graphql'
import { CategoryModel } from './category.model'

@ObjectType()
export class CategorySummaryModel {
  @Field(() => Number)
  categoryCount: number

  @Field(() => Number)
  transactionCount: number

  @Field(() => CategoryModel, { nullable: true })
  mostUsedCategory?: CategoryModel
}
