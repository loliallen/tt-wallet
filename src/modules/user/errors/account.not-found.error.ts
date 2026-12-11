import { NotFoundException } from '@nestjs/common';

export class AccountNotFoundException extends NotFoundException {
  constructor(id?: number) {
    super(`Account[${id}] not found`);
  }
}
