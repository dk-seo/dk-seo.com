import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { take } from 'rxjs/operators';

import { UtilityService } from './utility.service';

describe('UtilityService', () => {
    let utilityService: UtilityService;
    let httpTestingController: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting(), UtilityService],
        });

        utilityService = TestBed.inject(UtilityService);
        utilityService.localStorage.clear();
        httpTestingController = TestBed.inject(HttpTestingController);
    });

    describe('handle', () => {
        it('should storeObject', () => {
            const TEST = { a: 1 };
            utilityService.storeObject('test', TEST);
            expect(utilityService.localStorage.getItem('test')).toEqual('{"a":1}');
        });
        it('should getStoredObject', () => {
            utilityService.localStorage.setItem('test', '{"b":2}');
            expect(utilityService.getStoredObject<{ b: number }>('test')).toEqual({ b: 2 });
        });
        it('should return undefined if there is no string in local storage', () => {
            expect(utilityService.getStoredObject('test')).toBeUndefined();
        });
        it('should return version', () => {
            utilityService.version$.pipe(take(1)).subscribe(response => {
                expect(response).toEqual('a.b.c');
            });

            const req = httpTestingController.expectOne('/assets/version');
            expect(req.request.method).toEqual('GET');

            req.flush('a.b.c');
            httpTestingController.verify();
        });
    });
});
