import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ConfigService } from '@common/services';
import { MockCreatePostPayload, MockPost, MockUpdatePostPayload } from '@testing/mocks';
import { ConfigServiceStub, RouterStub } from '@testing/stubs';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { BlogService } from './blog.service';

describe('BlogService', () => {
    let blogService: BlogService;
    let httpTestingController: HttpTestingController;
    let configService: ConfigService;
    let router: Router;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                BlogService,
                { provide: Router, useValue: new RouterStub() },
                { provide: ConfigService, useValue: new ConfigServiceStub() },
            ],
        });

        blogService = TestBed.inject(BlogService);
        httpTestingController = TestBed.inject(HttpTestingController);
        configService = TestBed.inject(ConfigService);
        router = TestBed.inject(Router);
        configService.loadConfig();
    });

    describe('getPosts$', () => {
        it('should return an array of posts', () => {
            blogService.getPosts$().subscribe(response => {
                expect(response.length).toEqual(1);
            });
            const req = httpTestingController.expectOne('http://localhost:8200/api/latest/posts');
            expect(req.request.method).toEqual('GET');
            req.flush([new MockPost()]);
        });
        it('should return empty array without HTTP request when backend URL is empty', () => {
            vi.spyOn(configService, 'config', 'get').mockReturnValue({
                sbCleanBlogNodeURL: '',
                demoEnabled: false,
            });
            let result: unknown;
            blogService.getPosts$().subscribe(response => {
                result = response;
            });
            expect(result).toEqual([]);
            httpTestingController.verify();
        });
        it('should handle errors', () => {
            blogService
                .getPosts$()
                .pipe(
                    catchError((error: Error) => {
                        expect(error).toBeDefined();
                        return of([]);
                    })
                )
                .subscribe(() => {});
            const req = httpTestingController.expectOne('http://localhost:8200/api/latest/posts');
            expect(req.request.method).toEqual('GET');
            req.error(new ProgressEvent('error'));
        });
    });

    describe('getPost$', () => {
        it('should return a post by slug', () => {
            blogService.getPost$('TEST_SLUG').subscribe(response => {
                expect(response).toBeTruthy();
            });
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/TEST_SLUG?findBy=slug'
            );
            expect(req.request.method).toEqual('GET');
            req.flush(new MockPost());
        });
        it('should return null without HTTP request when backend URL is empty', () => {
            vi.spyOn(configService, 'config', 'get').mockReturnValue({
                sbCleanBlogNodeURL: '',
                demoEnabled: false,
            });
            let result: unknown = 'unset';
            blogService.getPost$('TEST_SLUG').subscribe(response => {
                result = response;
            });
            expect(result).toBeNull();
            httpTestingController.verify();
        });
        it('should handle errors', () => {
            blogService
                .getPost$('TEST_SLUG')
                .pipe(
                    catchError((error: Error) => {
                        expect(error).toBeDefined();
                        return of();
                    })
                )
                .subscribe(() => {});
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/TEST_SLUG?findBy=slug'
            );
            expect(req.request.method).toEqual('GET');
            req.error(new ProgressEvent('error'));
        });
    });

    describe('createPost$', () => {
        it('should create a post and navigate to /posts/:slug', () => {
            const navSpy = vi.spyOn(router, 'navigate');
            blogService.createPost$(new MockCreatePostPayload()).subscribe(response => {
                expect(response).toBeTruthy();
            });
            const req = httpTestingController.expectOne('http://localhost:8200/api/latest/posts');
            expect(req.request.method).toEqual('POST');
            req.flush(new MockPost());
            expect(navSpy).toHaveBeenCalledWith(['/posts', 'TEST_SLUG']);
        });
        it('should error without HTTP request when backend URL is empty', () => {
            vi.spyOn(configService, 'config', 'get').mockReturnValue({
                sbCleanBlogNodeURL: '',
                demoEnabled: false,
            });
            let caught: Error | undefined;
            blogService.createPost$(new MockCreatePostPayload()).subscribe({
                error: (err: Error) => {
                    caught = err;
                },
            });
            expect(caught?.message).toBe('Blog backend is not configured.');
            httpTestingController.verify();
        });
        it('should handle errors', () => {
            blogService
                .createPost$(new MockCreatePostPayload())
                .pipe(
                    catchError((error: Error) => {
                        expect(error).toBeDefined();
                        return of();
                    })
                )
                .subscribe(() => {});
            const req = httpTestingController.expectOne('http://localhost:8200/api/latest/posts');
            expect(req.request.method).toEqual('POST');
            req.error(new ProgressEvent('error'));
        });
    });

    describe('updatePost$', () => {
        it('should update a post and navigate to /posts/:slug', () => {
            const navSpy = vi.spyOn(router, 'navigate');
            blogService
                .updatePost$(new MockPost(), new MockUpdatePostPayload())
                .subscribe(response => {
                    expect(response).toBeTruthy();
                });
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/00000000-0000-0000-0000-000000000001'
            );
            expect(req.request.method).toEqual('PUT');
            req.flush(new MockPost());
            expect(navSpy).toHaveBeenCalledWith(['/posts', 'TEST_SLUG']);
        });
        it('should error without HTTP request when backend URL is empty', () => {
            vi.spyOn(configService, 'config', 'get').mockReturnValue({
                sbCleanBlogNodeURL: '',
                demoEnabled: false,
            });
            let caught: Error | undefined;
            blogService.updatePost$(new MockPost(), new MockUpdatePostPayload()).subscribe({
                error: (err: Error) => {
                    caught = err;
                },
            });
            expect(caught?.message).toBe('Blog backend is not configured.');
            httpTestingController.verify();
        });
        it('should handle errors', () => {
            blogService
                .updatePost$(new MockPost(), new MockUpdatePostPayload())
                .pipe(
                    catchError((error: Error) => {
                        expect(error).toBeDefined();
                        return of();
                    })
                )
                .subscribe(() => {});
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/00000000-0000-0000-0000-000000000001'
            );
            expect(req.request.method).toEqual('PUT');
            req.error(new ProgressEvent('error'));
        });
    });

    describe('deletePost$', () => {
        it('should delete a post', () => {
            blogService.deletePost$('00000000-0000-0000-0000-000000000001').subscribe(response => {
                expect(response).toBeTruthy();
            });
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/00000000-0000-0000-0000-000000000001'
            );
            expect(req.request.method).toEqual('DELETE');
            req.flush(new MockPost());
        });
        it('should error without HTTP request when backend URL is empty', () => {
            vi.spyOn(configService, 'config', 'get').mockReturnValue({
                sbCleanBlogNodeURL: '',
                demoEnabled: false,
            });
            let caught: Error | undefined;
            blogService.deletePost$('00000000-0000-0000-0000-000000000001').subscribe({
                error: (err: Error) => {
                    caught = err;
                },
            });
            expect(caught?.message).toBe('Blog backend is not configured.');
            httpTestingController.verify();
        });
        it('should handle errors', () => {
            blogService
                .deletePost$('00000000-0000-0000-0000-000000000001')
                .pipe(
                    catchError((error: Error) => {
                        expect(error).toBeDefined();
                        return of();
                    })
                )
                .subscribe(() => {});
            const req = httpTestingController.expectOne(
                'http://localhost:8200/api/latest/posts/00000000-0000-0000-0000-000000000001'
            );
            expect(req.request.method).toEqual('DELETE');
            req.error(new ProgressEvent('error'));
        });
    });
});
