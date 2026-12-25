import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { BlogService } from '@modules/blog/services';
import { ActivatedRouteStub, BlogServiceStub } from '@testing/stubs';

import { EditPostComponent } from './edit-post.component';

@Component({
    standalone: false,
    template: `
        <sb-edit-post></sb-edit-post>
    `,
})
class TestHostComponent {}

describe('EditPostComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, EditPostComponent],
            providers: [
                { provide: ActivatedRoute, useValue: new ActivatedRouteStub({}) },
                { provide: BlogService, useValue: BlogServiceStub },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        fixture.detectChanges();
    });

    it('should display the component', () => {
        expect(hostComponentNE.querySelector('sb-edit-post')).toBeTruthy();
    });
});
