import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

@Component({
    standalone: false,
    template: `
        <sb-footer></sb-footer>
    `,
})
class TestHostComponent {}

describe('FooterComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, FooterComponent],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        fixture.detectChanges();
    });

    it('should display the component', () => {
        expect(hostComponentNE.querySelector('sb-footer')).toBeTruthy();
    });

    it('should protect external target="_blank" links with rel="noopener noreferrer"', () => {
        const externalLinks = Array.from(hostComponentNE.querySelectorAll('a[target="_blank"]'));
        expect(externalLinks.length).toBeGreaterThan(0);
        for (const link of externalLinks) {
            const rel = link.getAttribute('rel') ?? '';
            expect(rel).toContain('noopener');
            expect(rel).toContain('noreferrer');
        }
    });

    it('should render the current copyright year', () => {
        const expected = `Copyright © Deok-Hwa (DK) Seo ${new Date().getFullYear()}`;
        expect(hostComponentNE.querySelector('.copyright')?.textContent?.trim()).toBe(expected);
    });
});
