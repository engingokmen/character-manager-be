import { Args, Query, Resolver } from '@nestjs/graphql';
import { CharactersService } from './characters.service';
import { Character } from './models/character.model';
import { GetCharactersArgs } from './dto/get-characters.args';

@Resolver(() => Character)
export class CharactersResolver {
  constructor(private readonly charactersService: CharactersService) {}

  @Query(() => [Character], { name: 'characters' })
  findAll(@Args() args: GetCharactersArgs) {
    return this.charactersService.findAll(args);
  }
}
