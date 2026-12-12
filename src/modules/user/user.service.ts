import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UserNotFoundException } from './errors/user.not-found.error.js';
import { UserModel } from '../../generated/prisma/models.js';
import { TransactionStatus } from '../../generated/prisma/enums.js';
import { MonthlyStatModel, UserId } from '../../common/models/user.model.js';
import { AccountID } from '../../common/models/account.model.js';
// import { AccountNotFoundException } from './errors/account.not-found.error.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async getByName(name: string): Promise<UserModel> {
    const user = await this.prisma.user.findFirst({
      where: { name },
      include: {
        accounts: {
          include: {
            incoming: true,
            outgoing: true,
          },
        },
      },
    });

    if (!user) {
      throw new UserNotFoundException(name);
    }

    return user;
  }

  async getMonthlyStats(userId: UserId) {
    const accounts = await this.prisma.account.findMany({
      where: { userId },
      select: { id: true, currency: true },
    });

    const accountIds = accounts.map((a) => a.id);
    if (accountIds.length === 0) return [];

    const txs = await this.prisma.transaction.findMany({
      where: {
        status: TransactionStatus.COMPLETED,
        OR: [
          { accountFromId: { in: accountIds } },
          { accountToId: { in: accountIds } },
        ],
      },
      orderBy: { createdAt: 'asc' },
    });

    const accountCurrencies = new Map<AccountID, string>();

    for (const account of accounts) {
      accountCurrencies.set(account.id, account.currency);
    }

    const map = new Map<string, MonthlyStatModel>();

    for (const tx of txs) {
      const txMonth = tx.createdAt.getMonth();
      const txYear = tx.createdAt.getFullYear();

      const key = `${txMonth}-${txYear}`;

      const firstAccount = tx.accountFromId || tx.accountToId;

      if (!firstAccount) continue;

      const currency = accountCurrencies.get(firstAccount);

      if (!currency) continue;

      const current = map.get(key) ?? {
        year: txYear,
        month: txMonth,
        currency,
        income: 0,
        expense: 0,
        count: 0,
      };

      const isIncoming =
        tx.accountToId !== null && accountIds.includes(tx.accountToId);
      const isOutgoing =
        tx.accountFromId !== null && accountIds.includes(tx.accountFromId);

      if (isIncoming && isOutgoing) {
        current.count++;
      } else if (isIncoming) {
        current.income += tx.amount;
        current.count++;
      } else if (isOutgoing) {
        current.expense += tx.amount;
        current.count++;
      }

      map.set(key, current);
    }

    return Array.from(map.values());
  }

  //   async withdraw(amount: number) {}

  //   async transfer(
  //     fromId: number,
  //     toId: number,
  //     amount: number,
  //     currency: string,
  //   ) {
  //     const fromAccount = await this.prisma.account.findFirst({
  //       where: { id: fromId },
  //     });

  //     if (!fromAccount) {
  //       throw new AccountNotFoundException(fromId);
  //     }
  //   }

  //   async topup(id: string, amount: string) {}
}
