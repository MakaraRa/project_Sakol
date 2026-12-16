import { Test, TestingModule } from '@nestjs/testing'
import { AssessmentQuestionsController } from './assessment-questions.controller'
import { AssessmentQuestionsService } from './assessment-questions.service'

describe('AssessmentQuestionsController', () => {
  let controller: AssessmentQuestionsController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssessmentQuestionsController],
      providers: [
        {
          provide: AssessmentQuestionsService,
          useValue: {
            findAll: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile()

    controller = module.get<AssessmentQuestionsController>(
      AssessmentQuestionsController,
    )
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })
})