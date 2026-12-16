import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common'

import { AssessmentQuestionsService } from './assessment-questions.service'
import { CreateAssessmentQuestionDto } from './dto/create-assessment-question.dto'
import { UpdateAssessmentQuestionDto } from './dto/update-assessment-question.dto'

@Controller('assessment-questions')
export class AssessmentQuestionsController {
  constructor(
    private readonly assessmentQuestionsService: AssessmentQuestionsService,
  ) {}

  @Get()
  findAll() {
    return this.assessmentQuestionsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assessmentQuestionsService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateAssessmentQuestionDto) {
    return this.assessmentQuestionsService.create(dto)
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAssessmentQuestionDto,
  ) {
    return this.assessmentQuestionsService.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.assessmentQuestionsService.remove(id)
  }
}