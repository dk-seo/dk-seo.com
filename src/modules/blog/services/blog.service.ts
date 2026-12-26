import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ConfigService } from '@common/services';
import {
    CreatePostPayload,
    Post,
    ResultsPost,
    UpdatePostPayload,
} from '@modules/blog/models';
import { Observable, of, throwError } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable()
export class BlogService {
    constructor(
        private http: HttpClient,
        private configService: ConfigService,
        private router: Router
    ) {}

    getPosts$(): Observable<Post[]> {
        const baseUrl = this.configService.config?.sbCleanBlogNodeURL;
        if (!baseUrl) {
            return of([]);
        }
        return this.http
            .get<ResultsPost[]>(`${baseUrl}/api/latest/posts`)
            .pipe(map(posts => posts as Post[]));
    }

    getPost$(postSlug: string): Observable<Post | null> {
        const baseUrl = this.configService.config?.sbCleanBlogNodeURL;
        if (!baseUrl) {
            return of(null);
        }
        const params = new HttpParams().set('findBy', 'slug');
        return this.http
            .get<ResultsPost>(`${baseUrl}/api/latest/posts/${postSlug}`, {
                params,
            })
            .pipe(map(post => post as Post));
    }

    createPost$(payload: CreatePostPayload): Observable<Post | Error> {
        const baseUrl = this.configService.config?.sbCleanBlogNodeURL;
        if (!baseUrl) {
            return throwError(() => new Error('Blog backend is not configured.'));
        }
        return this.http
            .post<ResultsPost>(`${baseUrl}/api/latest/posts`, payload)
            .pipe(
                tap(response => this.router.navigate(['/posts', response.slug])),
                map(post => post as Post)
            );
    }

    updatePost$(post: Post, payload: UpdatePostPayload): Observable<undefined | Error> {
        const baseUrl = this.configService.config?.sbCleanBlogNodeURL;
        if (!baseUrl) {
            return throwError(() => new Error('Blog backend is not configured.'));
        }
        return this.http
            .put<undefined>(`${baseUrl}/api/latest/posts/${post.id}`, payload)
            .pipe(tap(() => this.router.navigate(['/posts', post.slug])));
    }

    deletePost$(id: UUID): Observable<undefined | Error> {
        const baseUrl = this.configService.config?.sbCleanBlogNodeURL;
        if (!baseUrl) {
            return throwError(() => new Error('Blog backend is not configured.'));
        }
        return this.http
            .delete<undefined>(`${baseUrl}/api/latest/posts/${id}`)
            .pipe(tap(() => this.router.navigate([`/`])));
    }
}
