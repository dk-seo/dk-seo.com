import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NavigationModule } from './navigation.module';
import { NavigationService } from './services';

describe('NavigationModule', () => {
    it('should provide NavigationService when imported with forRoot()', () => {
        TestBed.configureTestingModule({
            imports: [NavigationModule.forRoot()],
            providers: [provideRouter([])],
        });

        expect(TestBed.inject(NavigationService)).toBeTruthy();
        expect(TestBed.inject(NavigationModule)).toBeTruthy();
    });
});
