import { Field, Float, GraphQLISODateTime, ID, ObjectType } from 'type-graphql'
import { UserModel } from './user.model'

@ObjectType()
export class CategoryModel {
  @Field(() => ID)
  id!: string

  @Field(() => String)
  title: string

  @Field(() => String)
  description?: string

  @Field(() => String)
  icon!: string

  @Field(() => String)
  color!: string

  @Field(() => String)
  userId: string

  @Field(() => UserModel)
  user?: UserModel

  @Field(() => Number, { defaultValue: 0 })
  transactionCount: number

  @Field(() => Number, { defaultValue: 0 })
  totalIncomeRegisters: number

  @Field(() => Float, { defaultValue: 0 })
  categoryBalance: number

  @Field(() => GraphQLISODateTime)
  createdAt!: Date

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date
}
