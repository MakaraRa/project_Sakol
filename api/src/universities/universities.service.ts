import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { CreateUniversityDto } from './dto/create-university.dto'
import { UpdateUniversityDto } from './dto/update-university.dto'

export interface University {
  id: number
  name: string
  slug: string
  location: string
  type: 'Public' | 'Private'
  description: string
  majorIds: number[]
}

@Injectable()
export class UniversitiesService {
  private universities: University[] = []
  private nextId = 1

  findAll() {
    return this.universities
  }

  findOne(id: number) {
    const university = this.universities.find((item) => item.id === id)

    if (!university) {
      throw new NotFoundException('University not found')
    }

    return university
  }

  create(dto: CreateUniversityDto) {
    const duplicate = this.universities.some(
      (item) => item.slug === dto.slug,
    )

    if (duplicate) {
      throw new ConflictException('University slug already exists')
    }

    const university: University = {
      id: this.nextId++,
      ...dto,
    }

    this.universities.push(university)

    return university
  }

  update(id: number, dto: UpdateUniversityDto) {
    const university = this.findOne(id)

    if (
      dto.slug &&
      this.universities.some(
        (item) => item.slug === dto.slug && item.id !== id,
      )
    ) {
      throw new ConflictException('University slug already exists')
    }

    Object.assign(university, dto)

    return university
  }

  remove(id: number) {
    const index = this.universities.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new NotFoundException('University not found')
    }

    this.universities.splice(index, 1)
  }
}