import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { NavigationService } from '@modules/navigation/services';
import { ActivatedRouteStub, RouterStub } from '@testing/stubs';
import { BehaviorSubject } from 'rxjs';

import { TopNavComponent } from './top-nav.component';

@Component({
    standalone: false,
    template: `
        <sb-top-nav></sb-top-nav>
    `,
})
class TestHostComponent {}

describe('TopNavComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    let component: TopNavComponent;
    let currentComponent$: BehaviorSubject<string>;
    let activatedRoute: ActivatedRoute;
    let router: Router;

    beforeEach(async () => {
        currentComponent$ = new BehaviorSubject('');
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, TopNavComponent],
            providers: [
                {
                    provide: NavigationService,
                    useValue: { currentComponent$: () => currentComponent$ },
                },
                { provide: ActivatedRoute, useValue: new ActivatedRouteStub({}) },
                { provide: Router, useValue: new RouterStub() },
            ],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;
        component = hostComponentDE.children[0].componentInstance;

        activatedRoute = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);

        fixture.detectChanges();
    });

    it('should display the component', () => {
        expect(hostComponentNE.querySelector('sb-top-nav')).toBeTruthy();
    });

    it('should track whether the active component is PostComponent', () => {
        expect(component.isOnPost).toBe(false);
        currentComponent$.next('PostComponent');
        expect(component.isOnPost).toBe(true);
        currentComponent$.next('HomeComponent');
        expect(component.isOnPost).toBe(false);
    });

    it('should toggle menu collapsed state on button click', () => {
        const button = hostComponentNE.querySelector('.navbar-toggler') as HTMLButtonElement;
        expect(component.isMenuCollapsed).toBe(true);
        button.click();
        expect(component.isMenuCollapsed).toBe(false);
        button.click();
        expect(component.isMenuCollapsed).toBe(true);
    });

    it('should unsubscribe on destroy', () => {
        const spy = vi.spyOn(component.subscription, 'unsubscribe');
        component.ngOnDestroy();
        expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should editPost', () => {
        const spy = vi.spyOn(router, 'navigateByUrl');
        activatedRoute.snapshot = ({
            params: { post: 'TEST' },
        } as unknown) as ActivatedRouteSnapshot;
        component.editPost();
        expect(spy).toHaveBeenCalledWith('/edit/TEST');
    });
});
