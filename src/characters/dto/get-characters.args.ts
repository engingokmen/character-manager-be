import { ArgsType, Field } from '@nestjs/graphql';
import { Gender, Status } from '../models/character.model';

@ArgsType()
export class GetCharactersArgs {
  @Field(() => Status, { nullable: true })
  status?: Status;

  @Field(() => Gender, { nullable: true })
  gender?: Gender;

  @Field(() => String, { nullable: true })
  search?: string;
}
