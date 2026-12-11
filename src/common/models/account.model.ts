import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AccountModel } from '../../generated/prisma/models.js';

@ObjectType()
export class OTAccountModel implements AccountModel {
  @Field(() => Int)
  id: number;
  @Field(() => String)
  currency: string;
  @Field(() => Int)
  userId: number;
}
