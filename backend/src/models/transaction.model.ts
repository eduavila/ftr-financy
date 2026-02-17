import { Field, Float, Int, GraphQLISODateTime, ID, ObjectType, registerEnumType } from 'type-graphql'
import { CategoryModel } from './category.model'
import { UserModel } from './user.model'
import { DateResolver } from 'graphql-scalars'

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

registerEnumType(TransactionType, {
  name: 'TransationType',
  description: 'Type of the transaction',
})


@ObjectType()
export class TransactionModel {
  @Field(() => ID)
  id!: string

  @Field(() => Float)
  amount: number

  @Field(() => DateResolver)
  date!: Date;

  @Field(() => String)
  description!: string

  @Field(() => String)
  get title(): string {
    return this.description
  }

  @Field(() => String)
  categoryId: string

  @Field(() => CategoryModel)
  category?: CategoryModel

  @Field(() => TransactionType)
  type: TransactionType

  @Field(() => String)
  userId: string

  @Field(() => UserModel)
  user?: UserModel

  @Field(() => GraphQLISODateTime)
  createdAt!: Date

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date
}

@ObjectType()
export class PaginatedTransactions {
  @Field(() => [TransactionModel])
  transactions: TransactionModel[]

  @Field(() => Int)
  totalCount: number
}

