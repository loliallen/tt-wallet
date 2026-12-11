import { Args, Query, Resolver } from '@nestjs/graphql';
import { UserModel } from '../../common/models/user.model.js';
import { UserService } from './user.service.js';

@Resolver(() => UserModel)
export class UserResolver {
  constructor(private readonly service: UserService) {}
  @Query(() => UserModel)
  user(@Args('name', { type: () => String }) name: string) {
    return this.service.getByName(name);
  }
}
