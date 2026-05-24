import { Module } from '@nestjs/common';
import { Score } from './entities/score.entity';
import { User } from './entities/user.entity';
import { ScoresController } from './scores.controller';
import { ScoresService } from './scores.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaderboardModule } from '../leaderboard/leaderboard.module';

@Module({
  imports: [TypeOrmModule.forFeature([Score, User]), LeaderboardModule],
  controllers: [ScoresController],
  providers: [ScoresService]
})
export class ScoresModule { }
