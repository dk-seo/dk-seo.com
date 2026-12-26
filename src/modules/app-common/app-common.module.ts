import { CommonModule } from '@angular/common';
import {
    APP_INITIALIZER,
    ModuleWithProviders,
    NgModule,
    SecurityContext,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { Config } from '@common/models';
import { IconsModule } from '@modules/icons/icons.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MarkdownModule, SANITIZE } from 'ngx-markdown';

import * as appCommonContainers from './containers';
import * as appCommonServices from './services';

const thirdParty = [IconsModule, NgbModule];

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        ...thirdParty,
        MarkdownModule.forRoot({
            sanitize: { provide: SANITIZE, useValue: SecurityContext.HTML },
        }),
    ],
    declarations: [...appCommonContainers.containers],
    exports: [...appCommonContainers.containers, ...thirdParty],
})
export class AppCommonModule {
    static forRoot(): ModuleWithProviders<AppCommonModule> {
        return {
            ngModule: AppCommonModule,
            providers: [
                ...appCommonServices.services,
                {
                    provide: APP_INITIALIZER,
                    useFactory: configServiceFactory,
                    multi: true,
                    deps: [appCommonServices.ConfigService, appCommonServices.PrismService],
                },
            ],
        };
    }
}

export function configServiceFactory(
    configService: appCommonServices.ConfigService
): () => Promise<Config> {
    return () => configService.loadConfig();
}
