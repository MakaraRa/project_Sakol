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

import { UniversitiesService } from './universities.service'
import { CreateUniversityDto } from './dto/create-university.dto'
import { UpdateUniversityDto } from './dto/update-university.dto'

@Controller('universities')
export class UniversitiesController {
  constructor(
    private readonly universitiesService: UniversitiesService,
  ) {}

  @Get()
  findAll() {
    return this.universitiesService.findAll()
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.universitiesService.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateUniversityDto) {
    return this.universitiesService.create(dto)
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUniversityDto,
  ) {
    return this.universitiesService.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.universitiesService.remove(id)
  }
}