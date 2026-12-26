import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BlogService } from '@modules/blog/services';
import { BlogServiceStub, RouterStub } from '@testing/stubs';
import { of } from 'rxjs';

import { PostComponent } from './post.component';

@Component({
    standalone: false,
    template: `
        <sb-post></sb-post>
    `,
})
class TestHostComponent {}

describe('PostComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    let component: PostComponent;
    let router: Router;
    let blogService: BlogService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, PostComponent],
            providers: [
                {
                    provide: ActivatedRoute,
                    useValue: { paramMap: of(convertToParamMap({ post: 'my-slug' })) },
                },
                { provide: Router, useValue: new RouterStub() },
                { provide: BlogService, useValue: { ...BlogServiceStub } },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        blogService = TestBed.inject(BlogService);
        vi.spyOn(blogService, 'getPost$');
        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;
        component = hostComponentDE.children[0].componentInstance;
        router = TestBed.inject(Router);

        fixture.detectChanges();
    });

    it('should display the component and fetch post by route slug', () => {
        expect(hostComponentNE.querySelector('sb-post')).toBeTruthy();
        expect(component.post).toBe('my-slug');
        expect(blogService.getPost$).toHaveBeenCalledWith('my-slug');
    });

    it('should editPost with current slug', () => {
        const spy = vi.spyOn(router, 'navigateByUrl');
        component.editPost();
        expect(spy).toHaveBeenCalledWith('/edit/my-slug');
    });

    it('should unsubscribe on destroy', () => {
        const spy = vi.spyOn(component.subscription, 'unsubscribe');
        component.ngOnDestroy();
        expect(spy).toHaveBeenCalledTimes(1);
    });
});
