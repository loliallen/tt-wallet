import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { TransactionModel } from '../../common/models/tx.model.js';
import { AccountModel } from '../../common/models/account.model.js';
import { AccountService } from './account.service.js';

@Resolver(() => AccountModel)
export class AccountResolver {
  constructor(private readonly service: AccountService) {}
  @ResolveField(() => Number, { name: 'balance' })
  balance(@Parent() account: AccountModel) {
    return this.service.getBalance({ accountId: account.id });
  }

  @ResolveField(() => Number, { name: 'available' })
  available(@Parent() account: AccountModel) {
    return this.service.getAvailable({ accountId: account.id });
  }

  @ResolveField(() => [TransactionModel], { name: 'transactions' })
  transactions(@Parent() account: AccountModel) {
    return this.service.getAccountTransactions({ accountId: account.id });
  }
}
