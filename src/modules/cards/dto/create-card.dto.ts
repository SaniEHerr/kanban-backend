import { IsString, IsMongoId } from 'class-validator';

export class CreateCardDto {
  @IsString()
  title: string;

  @IsMongoId()
  columnId: string;
}
