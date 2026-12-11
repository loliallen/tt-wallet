import { Args, Query, Resolver } from '@nestjs/graphql';
import { OTUserModel } from '../../common/models/user.model.js';
import { UserService } from './user.service.js';

@Resolver(() => OTUserModel)
export class UserResolver {
  constructor(private readonly service: UserService) {}
  @Query(() => OTUserModel)
  user(@Args('name', { type: () => String }) name: string) {
    return this.service.getByName(name);
  }
}
