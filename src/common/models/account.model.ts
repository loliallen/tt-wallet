import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { TransactionModel } from './tx.model.js';

@ObjectType()
export class AccountModel {
  @Field(() => Int)
  id: AccountID;

  @Field(() => Float, { nullable: true })
  balance?: number;

  @Field(() => Float, { nullable: true })
  available?: number;

  @Field(() => String)
  currency: string;

  @Field(() => [TransactionModel], { nullable: true })
  transactions: TransactionModel[];

  @Field(() => [TransactionModel], { nullable: true })
  outgoing?: TransactionModel[];

  @Field(() => [TransactionModel], { nullable: true })
  incoming?: TransactionModel[];
}

export type AccountID = number;
