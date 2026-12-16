import {
  IsArray,
  IsIn,
  IsInt,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class CreateUniversityDto {
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name!: string

  @IsString()
  @MinLength(2)
  @MaxLength(150)
  slug!: string

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  location!: string

  @IsIn(['Public', 'Private'])
  type!: 'Public' | 'Private'

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  description!: string

  @IsArray()
  @IsInt({ each: true })
  @Min(1, { each: true })
  majorIds!: number[]
}