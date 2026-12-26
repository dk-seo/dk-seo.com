import { Component, DebugElement, NO_ERRORS_SCHEMA, TemplateRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { BlogService } from '@modules/blog/services';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MockPost, MockPostFormValue, Post } from '@testing/mocks';
import { BlogServiceStub, ModalServiceStub } from '@testing/stubs';
import { of, throwError } from 'rxjs';

import { PostFormComponent } from './post-form.component';

@Component({
    standalone: false,
    template: `
        <sb-post-form [post]="post"></sb-post-form>
    `,
})
class TestHostComponent {
    post!: Post;
}

describe('PostFormComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    let component: PostFormComponent;
    let componentDE: DebugElement;

    let blogService: BlogService;
    let modalService: NgbModal;

    beforeEach(async () => {
        vi.restoreAllMocks();
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, PostFormComponent],
            providers: [
                FormBuilder,
                { provide: BlogService, useValue: { ...BlogServiceStub } },
                { provide: NgbModal, useValue: new ModalServiceStub() },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;

        componentDE = hostComponentDE.children[0];
        component = componentDE.componentInstance;

        blogService = TestBed.inject(BlogService);
        modalService = TestBed.inject(NgbModal);

        fixture.detectChanges();
    });

    it('should display the component', () => {
        expect(hostComponentNE.querySelector('sb-post-form')).toBeTruthy();
    });

    it('should populate form and unwrap url("...") when editing a post', () => {
        component.post = new MockPost();
        component.ngOnInit();
        expect(component.newPostForm.getRawValue()).toEqual({
            heading: 'TEST_HEADING',
            subHeading: 'TEST_SUB_HEADING',
            backgroundImage: 'TEST_BACKGROUND_IMAGE',
            body: 'TEST_BODY',
        });
    });

    describe('onSubmit', () => {
        it('should create a blog post', () => {
            const spy = vi
                .spyOn(blogService, 'createPost$')
                .mockImplementation(() => of({} as Post));
            component.newPostForm.setValue(new MockPostFormValue());
            component.onSubmit();
            expect(spy).toHaveBeenCalled();
        });
        it('should update a blog post', () => {
            component.post = new MockPost();
            component.ngOnInit();
            const spy = vi
                .spyOn(blogService, 'updatePost$')
                .mockImplementation(() => of(undefined));
            component.newPostForm.setValue(new MockPostFormValue());
            component.onSubmit();
            expect(spy).toHaveBeenCalled();
        });
        it('should NOT submit if form is INVALID and should mark controls touched', () => {
            const createSpy = vi
                .spyOn(blogService, 'createPost$')
                .mockImplementation(() => of({} as Post));
            const updateSpy = vi
                .spyOn(blogService, 'updatePost$')
                .mockImplementation(() => of(undefined));
            component.onSubmit();
            expect(createSpy).not.toHaveBeenCalled();
            expect(updateSpy).not.toHaveBeenCalled();
            expect(component.headingControl.touched).toBe(true);
            expect(component.bodyControl.touched).toBe(true);
        });
    });

    it('should deletePost', () => {
        component.post = new MockPost();
        component.ngOnInit();
        const spy = vi
            .spyOn(blogService, 'deletePost$')
            .mockImplementation(() => of(undefined));
        component.deletePost();
        expect(spy).toHaveBeenCalled();
    });

    it('should handle errors from create, update, and delete subscriptions', () => {
        const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        const err = new Error('Blog backend is not configured.');

        vi.spyOn(blogService, 'createPost$').mockReturnValue(throwError(() => err));
        component.newPostForm.setValue(new MockPostFormValue());
        component.onSubmit();

        component.post = new MockPost();
        vi.spyOn(blogService, 'updatePost$').mockReturnValue(throwError(() => err));
        component.onSubmit();

        vi.spyOn(blogService, 'deletePost$').mockReturnValue(throwError(() => err));
        component.deletePost();

        expect(errorSpy).toHaveBeenCalledTimes(3);
    });

    it('should show delete warning modal', () => {
        const spy = vi.spyOn(modalService, 'open');
        component.open({} as TemplateRef<unknown>);
        expect(spy).toHaveBeenCalled();
    });

    it('should delete post if confirmed', () => {
        const spy = vi.spyOn(component, 'deletePost').mockImplementation(() => {});
        ((modalService as unknown) as ModalServiceStub).resultValue = 'CONFIRM';
        component.open({} as TemplateRef<unknown>);
        expect(spy).toHaveBeenCalled();
    });

    it('should NOT delete post if cancelled', () => {
        const spy = vi.spyOn(component, 'deletePost').mockImplementation(() => {});
        ((modalService as unknown) as ModalServiceStub).resultValue = 'CANCEL';
        component.open({} as TemplateRef<unknown>);
        expect(spy).not.toHaveBeenCalled();
    });

    describe('Accessor Methods', () => {
        it('should test headingControl', () => {
            component.headingControl.markAsTouched();
            expect(component.headingControlValid).toBeFalsy();
            expect(component.headingControlInvalid).toBeTruthy();
            component.headingControl.setValue('TEST_HEADING');
            expect(component.headingControlValid).toBeTruthy();
            expect(component.headingControlInvalid).toBeFalsy();
            component.headingControl.setErrors({ heading: true });
            expect(component.headingControlInvalid).toBeTruthy();
        });
        it('should test subHeadingControl', () => {
            component.subHeadingControl.markAsTouched();
            expect(component.subHeadingControlValid).toBeFalsy();
            expect(component.subHeadingControlInvalid).toBeTruthy();
            component.subHeadingControl.setValue('TEST_SUB');
            expect(component.subHeadingControlValid).toBeTruthy();
            expect(component.subHeadingControlInvalid).toBeFalsy();
            component.subHeadingControl.setErrors({ subHeading: true });
            expect(component.subHeadingControlInvalid).toBeTruthy();
        });
        it('should test backgroundImageControl', () => {
            component.backgroundImageControl.markAsTouched();
            expect(component.backgroundImageControlValid).toBeFalsy();
            expect(component.backgroundImageControlInvalid).toBeTruthy();
            component.backgroundImageControl.setValue('assets/img/dk.jpg');
            expect(component.backgroundImageControlValid).toBeTruthy();
            expect(component.backgroundImageControlInvalid).toBeFalsy();
            component.backgroundImageControl.setErrors({ backgroundImage: true });
            expect(component.backgroundImageControlInvalid).toBeTruthy();
        });
        it('should test bodyControl', () => {
            component.bodyControl.markAsTouched();
            expect(component.bodyControlValid).toBeFalsy();
            expect(component.bodyControlInvalid).toBeTruthy();
            component.bodyControl.setValue('TEST_BODY');
            expect(component.bodyControlValid).toBeTruthy();
            expect(component.bodyControlInvalid).toBeFalsy();
            component.bodyControl.setErrors({ body: true });
            expect(component.bodyControlInvalid).toBeTruthy();
        });
    });
});
