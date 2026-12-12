import {
  ObjectType,
  Field,
  Int,
  Float,
  registerEnumType,
} from '@nestjs/graphql';
import { TransactionStatus } from '../../generated/prisma/enums.js';

registerEnumType(TransactionStatus, {
  name: 'TransactionStatus',
});

@ObjectType('Transaction')
export class TransactionModel {
  @Field(() => Int)
  id: TransactionId;

  @Field(() => Int, { nullable: true })
  accountFromId?: number | null;

  @Field(() => Int, { nullable: true })
  accountToId?: number | null;

  @Field(() => Float)
  amount: number;

  @Field(() => TransactionStatus)
  status: TransactionStatus;

  @Field(() => Int, { nullable: true })
  parentId?: number | null;

  @Field(() => Date)
  createdAt: Date;
}

export type TransactionId = number;
