import { Test, TestingModule } from '@nestjs/testing';
import { AssessmentQuestionsService } from './assessment-questions.service';

describe('AssessmentQuestionsService', () => {
  let service: AssessmentQuestionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AssessmentQuestionsService],
    }).compile();

    service = module.get<AssessmentQuestionsService>(AssessmentQuestionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
