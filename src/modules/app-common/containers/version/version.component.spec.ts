import { CommonModule } from '@angular/common';
import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UtilityService } from '@common/services';
import { UtilityServiceStub } from '@testing/stubs';

import { VersionComponent } from './version.component';

@Component({
    standalone: false,
    template: `
        <sb-version></sb-version>
    `,
})
class TestHostComponent {}

describe('VersionComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CommonModule],
            declarations: [TestHostComponent, VersionComponent],
            providers: [{ provide: UtilityService, useValue: new UtilityServiceStub() }],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        fixture.detectChanges();
    });

    it('should display the component with the version from version$', () => {
        expect(hostComponentNE.querySelector('sb-version')).toBeTruthy();
        expect(hostComponentNE.querySelector('sb-version span')?.textContent).toBe('VERSION');
    });
});
