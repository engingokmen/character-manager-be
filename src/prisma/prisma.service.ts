import { resolve } from 'node:path';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    super({
      datasources: {
        db: {
          url: normalizeDatabaseUrl(process.env.DATABASE_URL),
        },
      },
    });
  }

  async onModuleInit() {
    await this.$connect();
  }
}

function normalizeDatabaseUrl(databaseUrl?: string) {
  if (
    !databaseUrl ||
    (!databaseUrl.startsWith('file:./') && !databaseUrl.startsWith('file:../'))
  ) {
    return databaseUrl;
  }

  return `file:${resolve(process.cwd(), databaseUrl.slice('file:'.length))}`;
}
