import { Injectable } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
    UrlTree,
} from '@angular/router';
import { BlogService } from '@modules/blog/services';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable()
export class PostGuard {
    constructor(private blogService: BlogService, private router: Router) {}

    canActivate(
        _next: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Observable<boolean | UrlTree> {
        return this._canActivate(_next, state);
    }

    _canActivate(
        _next: ActivatedRouteSnapshot,
        _state: RouterStateSnapshot
    ): Observable<boolean | UrlTree> {
        return this.blogService.getPost$(_next.params['post']).pipe(
            switchMap(post => {
                if (post) {
                    return of(true);
                }
                return of(this.router.createUrlTree(['/error/404']));
            })
        );
    }
}
