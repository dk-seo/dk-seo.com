import { Component, DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
    CleanBlogHeaderComponent,
    extractSafeBackgroundImageUrl,
} from './clean-blog-header.component';

@Component({
    standalone: false,
    template: `
        <sb-clean-blog-header
            [backgroundImage]="backgroundImage"
            [heading]="heading"
            [subHeading]="subHeading"
            [meta]="meta"
            [siteHeading]="siteHeading"
        ></sb-clean-blog-header>
    `,
})
class TestHostComponent {
    backgroundImage = 'url("assets/img/graphics.png")';
    heading = 'Main Title';
    subHeading = 'Sub Title';
    meta = 'Posted today';
    siteHeading = true;
}

describe('CleanBlogHeaderComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let hostComponentDE: DebugElement;
    let hostComponentNE: Element;

    let component: CleanBlogHeaderComponent;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, CleanBlogHeaderComponent],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        hostComponentDE = fixture.debugElement;
        hostComponentNE = hostComponentDE.nativeElement;
        component = hostComponentDE.children[0].componentInstance;

        fixture.detectChanges();
    });

    it('should display the component with siteHeading template', () => {
        expect(hostComponentNE.querySelector('sb-clean-blog-header')).toBeTruthy();
        expect(hostComponentNE.querySelector('.site-heading h1')?.textContent).toBe('Main Title');
        expect(hostComponentNE.querySelector('.site-heading .subheading')?.textContent).toBe(
            'Sub Title'
        );
    });

    it('should render postHeading template when siteHeading is false', async () => {
        const postFixture = TestBed.createComponent(CleanBlogHeaderComponent);
        const postComponent = postFixture.componentInstance;
        postComponent.backgroundImage = 'url("assets/img/graphics.png")';
        postComponent.heading = 'Post Title';
        postComponent.subHeading = 'Post Subtitle';
        postComponent.meta = 'Dec 25, 2026';
        postComponent.siteHeading = false;
        postFixture.detectChanges();

        const el: Element = postFixture.nativeElement;
        expect(el.querySelector('.post-heading h1')?.textContent).toBe('Post Title');
        expect(el.querySelector('.post-heading .subheading')?.textContent).toBe('Post Subtitle');
        expect(el.querySelector('.post-heading .meta')?.textContent).toBe('Dec 25, 2026');
    });

    it('should allow valid relative asset URLs', () => {
        expect(extractSafeBackgroundImageUrl('url("assets/img/graphics.png")')).toBe(
            'assets/img/graphics.png'
        );
        expect(extractSafeBackgroundImageUrl("url('assets/img/dk.jpg')")).toBe('assets/img/dk.jpg');
        expect(extractSafeBackgroundImageUrl('url(/assets/img/dk.jpg)')).toBe('/assets/img/dk.jpg');
        expect(extractSafeBackgroundImageUrl('/assets/img/dk.jpg')).toBe('/assets/img/dk.jpg');
    });

    it('should allow valid https URLs', () => {
        expect(extractSafeBackgroundImageUrl('url("https://example.com/banner.jpg")')).toBe(
            'https://example.com/banner.jpg'
        );
        expect(extractSafeBackgroundImageUrl('https://example.com/banner.png')).toBe(
            'https://example.com/banner.png'
        );
    });

    it('should reject malicious or unsafe backgroundImage payloads', () => {
        expect(extractSafeBackgroundImageUrl(undefined)).toBeNull();
        expect(extractSafeBackgroundImageUrl('')).toBeNull();
        expect(extractSafeBackgroundImageUrl('url("")')).toBeNull();
        expect(extractSafeBackgroundImageUrl('http://example.com/banner.png')).toBeNull();
        expect(extractSafeBackgroundImageUrl('url("javascript:alert(1)")')).toBeNull();
        expect(extractSafeBackgroundImageUrl('data:image/svg+xml,<svg></svg>')).toBeNull();
        expect(extractSafeBackgroundImageUrl('ftp://example.com/image.png')).toBeNull();
        expect(extractSafeBackgroundImageUrl('not-a-valid-url')).toBeNull();
        expect(extractSafeBackgroundImageUrl('url("../secret.png")')).toBeNull();
        expect(extractSafeBackgroundImageUrl('url("assets/img/a.png\n")')).toBeNull();
        expect(extractSafeBackgroundImageUrl('url("assets/img/a.png"); background: red')).toBeNull();
        expect(
            extractSafeBackgroundImageUrl('url("https://example.com/a.jpg") } body { color: red }')
        ).toBeNull();
    });

    it('should clear safeBackgroudImage when updated to an unsafe URL', () => {
        expect(component.safeBackgroudImage).not.toBeNull();
        component.backgroundImage = 'url("javascript:alert(1)")';
        component.ngOnChanges();
        expect(component.safeBackgroudImage).toBeNull();
    });
});
