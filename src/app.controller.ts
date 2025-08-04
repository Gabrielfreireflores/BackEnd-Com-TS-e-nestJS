import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getHello() {
    
    const member = await this.prisma.user.create({
      data : {
        id: 1,
        email: 'Gabriel freire',
        expenses :3000,
      },
    });


    return {
      member,
    };

  
  }
}

