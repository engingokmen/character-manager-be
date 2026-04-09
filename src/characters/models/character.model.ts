import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';

export enum Status {
  ALIVE = 'ALIVE',
  DEAD = 'DEAD',
  UNKNOWN = 'UNKNOWN',
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  UNKNOWN = 'UNKNOWN',
}

registerEnumType(Status, {
  name: 'Status',
});

registerEnumType(Gender, {
  name: 'Gender',
});

@ObjectType()
export class Character {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  image: string;

  @Field(() => String)
  name: string;

  @Field(() => Status)
  status: Status;

  @Field(() => Gender)
  gender: Gender;

  @Field(() => String)
  description: string;
}
