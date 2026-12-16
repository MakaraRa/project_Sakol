import {
  IsArray,
  IsInt,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class CreateMajorDto {
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name!: string

  @IsString()
  @MinLength(2)
  @MaxLength(100)
  category!: string

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  description!: string

  @IsArray()
  @IsString({ each: true })
  @MinLength(2, { each: true })
  @MaxLength(150, { each: true })
  careers!: string[]

  @IsArray()
  @IsInt({ each: true })
  @Min(1, { each: true })
  universityIds!: number[]
}