import { Args, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { MonthlyStatModel, UserModel } from '../../common/models/user.model.js';
import { UserService } from './user.service.js';

@Resolver(() => UserModel)
export class UserResolver {
  constructor(private readonly service: UserService) {}
  @Query(() => UserModel)
  user(@Args('name', { type: () => String }) name: string) {
    return this.service.getByName(name);
  }

  @ResolveField(() => [MonthlyStatModel], { name: 'monthlyStats' })
  monthlyStat(@Parent() user: UserModel) {
    return this.service.getMonthlyStats(user.id);
  }
}
