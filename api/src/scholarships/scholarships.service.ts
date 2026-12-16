import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateScholarshipDto } from './dto/create-scholarship.dto'
import { UpdateScholarshipDto } from './dto/update-scholarship.dto'

export interface Scholarship {
  id: number
  name: string
  provider: string
  description: string
  universityIds: number[]
  deadline?: string
}

@Injectable()
export class ScholarshipsService {
  private scholarships: Scholarship[] = []
  private nextId = 1

  findAll() {
    return this.scholarships
  }

  findOne(id: number) {
    const scholarship = this.scholarships.find((item) => item.id === id)

    if (!scholarship) {
      throw new NotFoundException('Scholarship not found')
    }

    return scholarship
  }

  create(dto: CreateScholarshipDto) {
    const scholarship: Scholarship = {
      id: this.nextId++,
      ...dto,
    }

    this.scholarships.push(scholarship)

    return scholarship
  }

  update(id: number, dto: UpdateScholarshipDto) {
    const scholarship = this.findOne(id)

    Object.assign(scholarship, dto)

    return scholarship
  }

  remove(id: number) {
    const index = this.scholarships.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new NotFoundException('Scholarship not found')
    }

    this.scholarships.splice(index, 1)
  }
}