import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { UserNotFoundException } from './errors/user.not-found.error.js';
import { UserModel } from '../../generated/prisma/models.js';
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
