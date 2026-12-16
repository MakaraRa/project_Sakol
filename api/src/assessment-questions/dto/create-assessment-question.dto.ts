import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsString,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator'
import { Type } from 'class-transformer'

export class AssessmentOptionDto {
  @IsInt()
  @Min(1)
  id!: number

  @IsString()
  @MinLength(1)
  @MaxLength(300)
  text!: string
}

export class CreateAssessmentQuestionDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  category!: string

  @IsString()
  @MinLength(5)
  @MaxLength(1000)
  question!: string

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(10)
  @ValidateNested({ each: true })
  @Type(() => AssessmentOptionDto)
  options!: AssessmentOptionDto[]
}