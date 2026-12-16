import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateAssessmentQuestionDto } from './dto/create-assessment-question.dto'
import { UpdateAssessmentQuestionDto } from './dto/update-assessment-question.dto'

export interface AssessmentOption {
  id: number
  text: string
}

export interface AssessmentQuestion {
  id: number
  category: string
  question: string
  options: AssessmentOption[]
}

@Injectable()
export class AssessmentQuestionsService {
  private questions: AssessmentQuestion[] = []
  private nextId = 1

  findAll() {
    return this.questions
  }

  findOne(id: number) {
    const question = this.questions.find((item) => item.id === id)

    if (!question) {
      throw new NotFoundException('Assessment question not found')
    }

    return question
  }

  create(dto: CreateAssessmentQuestionDto) {
    const question: AssessmentQuestion = {
      id: this.nextId++,
      ...dto,
    }

    this.questions.push(question)

    return question
  }

  update(id: number, dto: UpdateAssessmentQuestionDto) {
    const question = this.findOne(id)

    Object.assign(question, dto)

    return question
  }

  remove(id: number) {
    const index = this.questions.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new NotFoundException('Assessment question not found')
    }

    this.questions.splice(index, 1)
  }
}