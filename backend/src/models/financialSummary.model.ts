import { Field, Float, ObjectType } from 'type-graphql'

@ObjectType()
export class FinancialSummaryModel {
    @Field(() => Float)
    totalBalance: number

    @Field(() => Float)
    monthlyIncome: number

    @Field(() => Float)
    monthlyExpenses: number
}
