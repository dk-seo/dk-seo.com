import { Component } from '@angular/core';
import { UtilityService } from '@modules/app-common/services';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
    selector: 'sb-version',
    standalone: false,
    templateUrl: './version.component.html',
    styleUrls: ['version.component.scss'],
})
export class VersionComponent {
    readonly version$: Observable<string>;

    constructor(private utilityService: UtilityService) {
        this.version$ = this.utilityService.version$.pipe(take(1));
    }
}
