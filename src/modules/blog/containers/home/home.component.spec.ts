import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { BlogService } from '@modules/blog/services';
import { BlogServiceStub } from '@testing/stubs';

import { HomeComponent } from './home.component';

@Component({
    standalone: false,
    template: `
        <sb-home></sb-home>
    `,
})
class TestHostComponent {}

describe('HomeComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;
    let meta: Meta;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, HomeComponent],
            providers: [{ provide: BlogService, useValue: BlogServiceStub }],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        meta = TestBed.inject(Meta);
        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        fixture.detectChanges();
    });

    it('should display the component and render posts', () => {
        expect(hostComponentNE.querySelector('sb-home')).toBeTruthy();
        expect(hostComponentNE.querySelector('.post-title')?.textContent).toBe('TEST_HEADING');
        expect(hostComponentNE.querySelector('.post-subtitle')?.textContent).toBe(
            'TEST_SUB_HEADING'
        );
    });

    it('should set the Description meta tag', () => {
        expect(meta.getTag('name="Description"')?.content).toBe("Deok-Hwa (DK) Seo's Home.");
    });
});
