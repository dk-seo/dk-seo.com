import { AfterViewInit, Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
    selector: 'textarea[autosize]',
    standalone: false,
})
export class AutosizeDirective implements AfterViewInit {
    constructor(private elementRef: ElementRef<HTMLTextAreaElement>) {}

    ngAfterViewInit(): void {
        this.adjust();
    }

    @HostListener('input')
    onInput(): void {
        this.adjust();
    }

    @HostListener('window:resize')
    onResize(): void {
        this.adjust();
    }

    private adjust(): void {
        const el = this.elementRef.nativeElement;
        el.style.overflow = 'hidden';
        el.style.height = 'auto';
        el.style.height = `${el.scrollHeight}px`;
    }
}
