import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { of } from 'rxjs';

import { ROUTES } from './blog-routing.module';
import { PostGuard } from './guards';

describe('BlogRoutingModule routes', () => {
    it('should delegate posts/:post canActivate guard to PostGuard', () => {
        const postRoute = ROUTES.find(route => route.path === 'posts/:post');
        const guardFn = postRoute?.canActivate?.[0] as CanActivateFn;
        const canActivate = vi.fn(() => of(true));

        TestBed.configureTestingModule({
            providers: [{ provide: PostGuard, useValue: { canActivate } }],
        });

        const route = { params: { post: 'hello' } } as unknown as ActivatedRouteSnapshot;
        const state = { url: '/posts/hello' } as RouterStateSnapshot;

        let result: unknown;
        TestBed.runInInjectionContext(() => {
            result = guardFn(route, state);
        });

        expect(canActivate).toHaveBeenCalledWith(route, state);
        expect(result).toBeDefined();
    });
});
