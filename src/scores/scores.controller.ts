import { Controller, Post, Body } from '@nestjs/common';
import { ScoresService } from './scores.service';
import { SubmitScoreDto } from './dto/submit-score.dto';

@Controller('scores')
export class ScoresController {
    constructor(
        private readonly scoreService: ScoresService
    ) { }
    @Post()
    submit(@Body() submitScoreDto: SubmitScoreDto) {
        return this.scoreService.create(submitScoreDto)
    }

}
