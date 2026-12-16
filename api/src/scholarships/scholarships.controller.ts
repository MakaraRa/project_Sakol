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

import { ScholarshipsService } from './scholarships.service'
import { CreateScholarshipDto } from './dto/create-scholarship.dto'
import { UpdateScholarshipDto } from './dto/update-scholarship.dto'

@Controller('scholarships')
export class ScholarshipsController {
  constructor(
    private readonly scholarshipsService: ScholarshipsService,
  ) {}

  @Get()
  findAll() {
    return this.scholarshipsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.scholarshipsService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateScholarshipDto) {
    return this.scholarshipsService.create(dto)
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateScholarshipDto,
  ) {
    return this.scholarshipsService.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.scholarshipsService.remove(id)
  }
}