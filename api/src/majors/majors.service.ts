import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateMajorDto } from './dto/create-major.dto'
import { UpdateMajorDto } from './dto/update-major.dto'

export interface Major {
  id: number
  name: string
  category: string
  description: string
  careers: string[]
  universityIds: number[]
}

@Injectable()
export class MajorsService {
  private majors: Major[] = []
  private nextId = 1

  findAll() {
    return this.majors
  }

  findOne(id: number) {
    const major = this.majors.find((item) => item.id === id)

    if (!major) {
      throw new NotFoundException('Major not found')
    }

    return major
  }

  create(dto: CreateMajorDto) {
    const major: Major = {
      id: this.nextId++,
      ...dto,
    }

    this.majors.push(major)

    return major
  }

  update(id: number, dto: UpdateMajorDto) {
    const major = this.findOne(id)

    Object.assign(major, dto)

    return major
  }

  remove(id: number) {
    const index = this.majors.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new NotFoundException('Major not found')
    }

    this.majors.splice(index, 1)
  }
}