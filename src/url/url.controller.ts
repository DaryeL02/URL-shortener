import { Controller, Body, Post, Get} from '@nestjs/common';
import { CreateUrlDto } from './dto/create-url.dto';
import { UrlService } from './url.service';

@Controller('url')
export class UrlController {
    constructor(private readonly urlService: UrlService) {}
    @Post()
    create(@Body() createUrlDto: CreateUrlDto) {
        return this.urlService.archiveJSON({ received: createUrlDto.longUrl });
    }
    
    @Get()
    getURLs() : string[]  {
    return this.urlService.showURLs();
    }
}