import { Field, ObjectType, Int } from '@nestjs/graphql';
import { UserModel } from '../../generated/prisma/models.js';

@ObjectType()
export class OTUserModel implements UserModel {
  @Field(() => Int)
  id: number;
  @Field(() => String)
  name: string;
}
