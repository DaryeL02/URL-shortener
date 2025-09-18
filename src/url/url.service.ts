import { Injectable } from '@nestjs/common';

@Injectable()
export class UrlService {
    private URLs: string[] = [];

    archiveJSON(data: any) {
        this.URLs.push(data.received);
        return data;
    }

    showURLs() {
        return this.URLs;
    }
}