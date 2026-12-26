import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { AutosizeDirective } from './autosize.directive';

@Component({
    standalone: false,
    template: `
        <textarea autosize></textarea>
    `,
})
class TestHostComponent {}

describe('AutosizeDirective', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let textarea: HTMLTextAreaElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [TestHostComponent, AutosizeDirective],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        textarea = fixture.debugElement.query(By.css('textarea')).nativeElement;
        Object.defineProperty(textarea, 'scrollHeight', { value: 120, configurable: true });
        fixture.detectChanges();
    });

    it('should adjust textarea height and overflow on init', () => {
        expect(textarea.style.overflow).toBe('hidden');
        expect(textarea.style.height).toBe('120px');
    });

    it('should readjust textarea height on input', () => {
        Object.defineProperty(textarea, 'scrollHeight', { value: 200, configurable: true });
        textarea.dispatchEvent(new Event('input'));
        expect(textarea.style.overflow).toBe('hidden');
        expect(textarea.style.height).toBe('200px');
    });

    it('should readjust textarea height on window resize', () => {
        Object.defineProperty(textarea, 'scrollHeight', { value: 260, configurable: true });
        window.dispatchEvent(new Event('resize'));
        expect(textarea.style.overflow).toBe('hidden');
        expect(textarea.style.height).toBe('260px');
    });
});
