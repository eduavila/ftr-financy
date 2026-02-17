import { Field, Float, InputType } from 'type-graphql'
import { TransactionType } from '../../models/transaction.model'
import { DateResolver } from 'graphql-scalars'

@InputType()
export class CreateTransactionInput {
  @Field(() => Float)
  amount!: number

  @Field(() => DateResolver)
  date!: Date

  @Field(() => TransactionType)
  type!: TransactionType

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String)
  categoryId!: string
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => Float, { nullable: true })
  amount?: number

  @Field(() => DateResolver, { nullable: true })
  date?: Date

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => String, { nullable: true })
  categoryId?: string
}

@InputType()
export class TransactionFilter {
  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => String, { nullable: true })
  categoryId?: string

  @Field(() => String, { nullable: true })
  search?: string

  @Field(() => DateResolver, { nullable: true })
  startDate?: Date

  @Field(() => DateResolver, { nullable: true })
  endDate?: Date
}
