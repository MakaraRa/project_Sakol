import {
  IsArray,
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class CreateScholarshipDto {
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name!: string

  @IsString()
  @MinLength(2)
  @MaxLength(150)
  provider!: string

  @IsString()
  @MinLength(10)
  @MaxLength(2000)
  description!: string

  @IsArray()
  @IsInt({ each: true })
  @Min(1, { each: true })
  universityIds!: number[]

  @IsOptional()
  @IsDateString()
  deadline?: string
}