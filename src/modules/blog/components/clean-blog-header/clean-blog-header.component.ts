import {
    ChangeDetectionStrategy,
    Component,
    Input,
    OnChanges,
    OnInit,
} from '@angular/core';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';

const SAFE_ASSET_PATH_RE = /^\/?assets\/[a-zA-Z0-9/_\-.]+$/;
const UNSAFE_CSS_URL_CHARS_RE = /["'()\\\s\u0000-\u001f\u007f]/;

export function extractSafeBackgroundImageUrl(raw: string | undefined): string | null {
    if (!raw) {
        return null;
    }

    const trimmed = raw.trim();
    const urlMatch = /^url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]+))\s*\)$/i.exec(trimmed);
    const candidate = urlMatch ? (urlMatch[1] ?? urlMatch[2] ?? urlMatch[3] ?? '') : trimmed;

    if (!candidate || UNSAFE_CSS_URL_CHARS_RE.test(candidate)) {
        return null;
    }

    if (SAFE_ASSET_PATH_RE.test(candidate) && !candidate.includes('..')) {
        return candidate;
    }

    try {
        const parsed = new URL(candidate);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
            return candidate;
        }
    } catch {
        return null;
    }

    return null;
}

@Component({
    selector: 'sb-clean-blog-header',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './clean-blog-header.component.html',
    styleUrls: ['clean-blog-header.component.scss'],
})
export class CleanBlogHeaderComponent implements OnInit, OnChanges {
    @Input() backgroundImage!: string;
    @Input() heading!: string;
    @Input() subHeading!: string;
    @Input() meta!: string;
    @Input() siteHeading = false;

    safeBackgroudImage: SafeStyle | null = null;

    constructor(private domSanitizer: DomSanitizer) {}

    ngOnInit(): void {
        this.updateBackgroundImage();
    }

    ngOnChanges(): void {
        this.updateBackgroundImage();
    }

    private updateBackgroundImage(): void {
        const safeUrl = extractSafeBackgroundImageUrl(this.backgroundImage);
        this.safeBackgroudImage = safeUrl
            ? this.domSanitizer.bypassSecurityTrustStyle(`url("${safeUrl}")`)
            : null;
    }
}
