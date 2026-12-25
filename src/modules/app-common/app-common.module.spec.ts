import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { SecurityContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SANITIZE } from 'ngx-markdown';

import { AppCommonModule, configServiceFactory } from './app-common.module';
import { ConfigService } from './services';

describe('AppCommonModule security', () => {
    it('should configure ngx-markdown with HTML sanitization enabled', () => {
        TestBed.configureTestingModule({
            imports: [AppCommonModule.forRoot()],
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });

        expect(TestBed.inject(SANITIZE)).toBe(SecurityContext.HTML);
    });

    it('should invoke loadConfig from configServiceFactory', async () => {
        const expected = { sbCleanBlogNodeURL: 'http://localhost:8200', demoEnabled: false };
        const configService = {
            loadConfig: vi.fn(() => Promise.resolve(expected)),
        } as unknown as ConfigService;

        const result = await configServiceFactory(configService)();
        expect(configService.loadConfig).toHaveBeenCalledTimes(1);
        expect(result).toEqual(expected);
    });
});
