import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, ChildActivationEnd, Router } from '@angular/router';
import { RouterStub } from '@testing/stubs';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
    let fixture: ComponentFixture<AppComponent>;

    let component: AppComponent;
    let componentDE: DebugElement;

    let router: RouterStub;
    let titleService: Title;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            providers: [
                {
                    provide: Router,
                    useValue: new RouterStub(),
                },
                Title,
            ],
            declarations: [AppComponent],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(AppComponent);
        componentDE = fixture.debugElement;
        component = componentDE.componentInstance;

        fixture.detectChanges();

        router = (TestBed.inject(Router) as unknown) as RouterStub;
        titleService = TestBed.inject(Title);
    });

    it('should create the app', () => {
        expect(component).toBeTruthy();
    });

    it(`should have initial title 'Deok-Hwa (DK) Seo'`, () => {
        expect(component.title).toEqual('Deok-Hwa (DK) Seo');
    });

    it('should set the default title', () => {
        const spy = vi.spyOn(titleService, 'setTitle');
        router.events.next(
            new ChildActivationEnd(({
                firstChild: {
                    firstChild: null,
                    data: {},
                },
            } as unknown) as ActivatedRouteSnapshot)
        );
        expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should set the title from data', () => {
        const spy = vi.spyOn(titleService, 'setTitle');
        router.events.next(
            new ChildActivationEnd(({
                firstChild: null,
                data: {
                    title: 'TEST',
                },
            } as unknown) as ActivatedRouteSnapshot)
        );
        expect(spy).toHaveBeenCalledWith('TEST');
    });
});
