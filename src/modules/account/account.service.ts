import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { TransactionStatus } from '../../generated/prisma/enums.js';
import { AccountDetailsDto } from './dto/account-details.dto.js';

@Injectable()
export class AccountService {
  constructor(private readonly prisma: PrismaService) {}

  getAccountTransactions({ accountId }: AccountDetailsDto) {
    return this.prisma.transaction.findMany({
      where: {
        OR: [
          {
            accountFromId: accountId,
          },
          {
            accountToId: accountId,
          },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAvailable(dto: AccountDetailsDto) {
    const txs = await this.getAccountTransactions(dto);

    return txs.reduce<number>((acc, tx) => {
      let amount = tx.amount;
      if (tx.accountFromId === dto.accountId) {
        amount *= -1;
      }
      if (tx.status === TransactionStatus.FAILED) {
        return acc;
      }
      if (amount > 0 || tx.status === TransactionStatus.COMPLETED) {
        return acc + amount;
      }
      return acc;
    }, 0);
  }

  async getBalance(dto: AccountDetailsDto) {
    const txs = await this.getAccountTransactions(dto);

    return txs.reduce<number>((acc, tx) => {
      if (tx.status !== TransactionStatus.COMPLETED) {
        return acc;
      }

      let amount = tx.amount;
      if (tx.accountFromId === dto.accountId) {
        amount *= -1;
      }
      return acc + amount;
    }, 0);
  }
}
