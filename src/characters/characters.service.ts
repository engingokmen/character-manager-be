import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GetCharactersArgs } from './dto/get-characters.args';
import { Prisma } from '@prisma/client';

@Injectable()
export class CharactersService {
  constructor(private prisma: PrismaService) {}

  async findAll(args: GetCharactersArgs) {
    const { status, gender, search } = args;

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (gender) {
      where.gender = gender;
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const characters = await this.prisma.character.findMany({
      where,
    });

    // We can confidently return the DB entities since they map structurally to Character ObjectType
    return characters;
  }
}
