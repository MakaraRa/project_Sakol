import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UniversitiesModule } from './universities/universities.module';
import { MajorsModule } from './majors/majors.module';
import { ScholarshipsModule } from './scholarships/scholarships.module';
import { AssessmentQuestionsModule } from './assessment-questions/assessment-questions.module';


@Module({
  imports: [UniversitiesModule, MajorsModule, ScholarshipsModule, AssessmentQuestionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

