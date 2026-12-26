import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SBRouteData } from '@modules/navigation/models';

import * as errorContainers from './containers';
import { ErrorModule } from './error.module';

export const ROUTES: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: '404',
    },
    {
        path: '401',
        component: errorContainers.Error401Component,
        data: {
            title: 'Error 401 - Deok-Hwa (DK) Seo',
        } as SBRouteData,
    },
    {
        path: '404',
        component: errorContainers.Error404Component,
        data: {
            title: 'Error 404 - Deok-Hwa (DK) Seo',
        } as SBRouteData,
    },
    {
        path: '500',
        component: errorContainers.Error500Component,
        data: {
            title: 'Error 500 - Deok-Hwa (DK) Seo',
        } as SBRouteData,
    },
    {
        path: '**',
        component: errorContainers.Error404Component,
    },
];

@NgModule({
    imports: [ErrorModule, RouterModule.forChild(ROUTES)],
    exports: [RouterModule],
})
export class ErrorRoutingModule {}
