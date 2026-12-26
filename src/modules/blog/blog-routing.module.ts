import { inject, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BlogModule } from './blog.module';
import * as blogContainers from './containers';
import * as blogGuards from './guards';

export const ROUTES: Routes = [
    {
        path: '',
        component: blogContainers.HomeComponent,
    },
    {
        path: 'about',
        component: blogContainers.AboutComponent,
    },
    {
        path: 'new',
        component: blogContainers.NewPostComponent,
    },
    {
        path: 'edit/:post',
        component: blogContainers.EditPostComponent,
    },
    {
        path: 'posts/:post',
        canActivate: [(route, state) => inject(blogGuards.PostGuard).canActivate(route, state)],
        component: blogContainers.PostComponent,
    },
];

@NgModule({
    imports: [BlogModule, RouterModule.forChild(ROUTES)],
    exports: [RouterModule],
})
export class BlogRoutingModule {}
