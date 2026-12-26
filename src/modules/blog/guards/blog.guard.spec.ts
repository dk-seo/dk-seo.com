import { TestBed } from '@angular/core/testing';
import {
    ActivatedRouteSnapshot,
    provideRouter,
    RouterStateSnapshot,
    UrlTree,
} from '@angular/router';
import { BlogService } from '@modules/blog/services';
import { ActivatedRouteSnapshotMock, MockPost } from '@testing/mocks';
import { BlogServiceStub } from '@testing/stubs';
import { of } from 'rxjs';

import { PostGuard } from './blog.guard';

describe('Blog Module Guards', () => {
    let postGuard: PostGuard;
    let blogService: BlogService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                PostGuard,
                { provide: BlogService, useValue: BlogServiceStub },
            ],
        });
        postGuard = TestBed.inject(PostGuard);
        blogService = TestBed.inject(BlogService);
    });

    describe('canActivate', () => {
        it('should activate when post exists', () => {
            const spy = vi
                .spyOn(blogService, 'getPost$')
                .mockImplementation(() => of(new MockPost()));
            let result: boolean | UrlTree | undefined;
            postGuard
                .canActivate(
                    (new ActivatedRouteSnapshotMock() as unknown) as ActivatedRouteSnapshot,
                    {} as RouterStateSnapshot
                )
                .subscribe(response => {
                    result = response;
                });
            expect(spy).toHaveBeenCalled();
            expect(result).toBe(true);
        });
        it('should redirect to /error/404 when post is missing', () => {
            const spy = vi.spyOn(blogService, 'getPost$').mockImplementation(() => of(null));
            let result: boolean | UrlTree | undefined;
            postGuard
                .canActivate(
                    (new ActivatedRouteSnapshotMock() as unknown) as ActivatedRouteSnapshot,
                    {} as RouterStateSnapshot
                )
                .subscribe(response => {
                    result = response;
                });
            expect(spy).toHaveBeenCalled();
            expect(result instanceof UrlTree).toBe(true);
            expect(result?.toString()).toBe('/error/404');
        });
    });
});
