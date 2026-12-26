import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppCommonModule } from '@common/app-common.module';
import { NavigationModule } from '@modules/navigation/navigation.module';

import * as errorContainers from './containers';

@NgModule({
    imports: [CommonModule, RouterModule, AppCommonModule, NavigationModule],
    declarations: [...errorContainers.containers],
    exports: [...errorContainers.containers],
})
export class ErrorModule {}
