import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Error404Component } from './error-404.component';

@Component({
    standalone: false,
    template: `
        <sb-error-404></sb-error-404>
    `,
})
class TestHostComponent {}

describe('Error404Component', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, Error404Component],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        fixture.detectChanges();
    });

    it('should display the component', () => {
        expect(hostComponentNE.querySelector('sb-error-404')).toBeTruthy();
    });
});
