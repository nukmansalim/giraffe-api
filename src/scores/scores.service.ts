import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Score } from './entities/score.entity';
import { User } from './entities/user.entity';
import { SubmitScoreDto } from './dto/submit-score.dto';
import { RedisService } from '../redis/redis.service';
import { LeaderboardGateway } from '../leaderboard/leaderboard.gateway';

@Injectable()
export class ScoresService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,

        @InjectRepository(Score)
        private scoreRepository: Repository<Score>,

        private redisService: RedisService,
        private leaderboardGateway: LeaderboardGateway

    ) { }

    async create(submitScoreDto: SubmitScoreDto) {
        const { username, wpm, accuracy } = submitScoreDto;

        let user = await this.userRepository.findOne({
            where: { username }
        })
        if (!user) {
            user = this.userRepository.create({ username })
            await this.userRepository.save(user)
        }

        const newScore = this.scoreRepository.create({
            wpm, accuracy, user
        })
        await this.scoreRepository.save(newScore)

        const redis = this.redisService.getClient()
        await redis.zadd('global_leaderboard', 'GT', wpm, username)
        return {
            message: 'skor berhasil disimpan',
            data: newScore
        }
    }
}
