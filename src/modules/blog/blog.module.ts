import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@common/app-common.module';
import { NavigationModule } from '@modules/navigation/navigation.module';
import { MarkdownModule } from 'ngx-markdown';

import * as blogComponents from './components';
import * as blogContainers from './containers';
import * as blogDirectives from './directives';
import * as blogGuards from './guards';
import * as blogServices from './services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        ReactiveFormsModule,
        FormsModule,
        MarkdownModule.forChild(),
        AppCommonModule,
        NavigationModule,
    ],
    providers: [...blogServices.services, ...blogGuards.guards],
    declarations: [
        ...blogContainers.containers,
        ...blogComponents.components,
        ...blogDirectives.directives,
    ],
    exports: [
        ...blogContainers.containers,
        ...blogComponents.components,
        ...blogDirectives.directives,
    ],
})
export class BlogModule {}
