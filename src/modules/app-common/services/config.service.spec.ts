import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MockConfig } from '@testing/mocks';

import { ConfigService } from './config.service';

describe('ConfigService', () => {
    let configService: ConfigService;
    let httpTestingController: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), ConfigService],
        });

        configService = TestBed.inject(ConfigService);
        httpTestingController = TestBed.inject(HttpTestingController);
    });

    describe('handle', () => {
        it('should loadConfig', async () => {
            const mockConfig = new MockConfig();
            const promise = configService.loadConfig();
            const req = httpTestingController.expectOne('assets/config.json');
            expect(req.request.method).toEqual('GET');
            req.flush(mockConfig);
            await promise;
            httpTestingController.verify();
            expect(configService.config).toEqual(mockConfig);
        });
    });
});
