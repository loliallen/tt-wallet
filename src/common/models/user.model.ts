import { Field, ObjectType, Int, Float } from '@nestjs/graphql';
import { AccountModel } from './account.model.js';

@ObjectType('MonthlyStat')
export class MonthlyStatModel {
  @Field(() => Int)
  year: number;
  @Field(() => Int)
  month: number;
  @Field(() => String)
  currency: string;

  @Field(() => Float)
  income: number;
  @Field(() => Float)
  expense: number;
  @Field(() => Int)
  count: number;
}
@ObjectType('User')
export class UserModel {
  @Field(() => Int)
  id: UserId;

  @Field(() => String)
  name: string;

  @Field(() => [AccountModel])
  accounts: AccountModel[];

  @Field(() => [MonthlyStatModel], { nullable: true })
  monthlyStats?: MonthlyStatModel[];
}

export type UserId = number;
