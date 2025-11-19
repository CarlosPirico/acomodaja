import { Controller, Post, Body } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()

@Controller('customer')
export class CustomerController {
  constructor(private readonly service: CustomerService) {}

  @Post('encrypt-cvc')
  encryptCvc(@Body() body: { cvc: string; token: string }) {
    const { cvc, token } = body;
    return this.service.getCcCvcEncrypted(cvc, token);
  }
}
