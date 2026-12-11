import { NotFoundException } from '@nestjs/common';

export class UserNotFoundException extends NotFoundException {
  constructor(name?: string) {
    super(`User with name [${name}] is not found`);
  }
}
