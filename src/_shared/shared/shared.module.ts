import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TransactionContextService } from '../database/services/transaction-context.service';
import { TransactionService } from '../database/services/transaction.service';

@Module({
})
export class SharedModule {}
