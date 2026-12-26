import { TestBed } from '@angular/core/testing';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';

import { IconsModule } from './icons.module';

describe('IconsModule', () => {
    let library: FaIconLibrary;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [IconsModule],
        });
        library = TestBed.inject(FaIconLibrary);
    });

    it('should register all used solid icons', () => {
        expect(library.getIconDefinition('fas', 'arrow-left')).toBeTruthy();
        expect(library.getIconDefinition('fas', 'bars')).toBeTruthy();
        expect(library.getIconDefinition('fas', 'circle')).toBeTruthy();
    });

    it('should register all used brand icons', () => {
        expect(library.getIconDefinition('fab', 'github')).toBeTruthy();
        expect(library.getIconDefinition('fab', 'linkedin')).toBeTruthy();
        expect(library.getIconDefinition('fab', 'markdown')).toBeTruthy();
    });
});
