import { ChangeDetectionStrategy, Component, Input, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { Post } from '@modules/blog/models';
import { BlogService } from '@modules/blog/services';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'sb-post-form',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './post-form.component.html',
    styleUrls: ['post-form.component.scss'],
})
export class PostFormComponent implements OnInit {
    @Input() post?: Post;
    newPostForm;

    constructor(
        private fb: FormBuilder,
        private blogService: BlogService,
        private modalService: NgbModal
    ) {
        this.newPostForm = this.fb.nonNullable.group({
            heading: ['', [Validators.required]],
            subHeading: ['', [Validators.required]],
            backgroundImage: ['', [Validators.required]],
            body: ['', [Validators.required]],
        });
    }

    ngOnInit() {
        if (this.post) {
            this.newPostForm.setValue({
                heading: this.post.heading,
                subHeading: this.post.subHeading,
                backgroundImage: this.post.backgroundImage.replace(/^url\("(.+)"\)/, '$1'),
                body: this.post.body,
            });
        }
    }

    onSubmit() {
        if (this.newPostForm.status === 'VALID') {
            const formValue = this.newPostForm.getRawValue();
            if (!this.post) {
                this.blogService.createPost$(formValue).subscribe({
                    next: response => console.log(response),
                    error: err => console.error(err),
                });
            } else {
                this.blogService.updatePost$(this.post, formValue).subscribe({
                    next: response => console.log(response),
                    error: err => console.error(err),
                });
            }
        }

        for (const control of Object.values(this.newPostForm.controls)) {
            control.markAllAsTouched();
        }
    }

    deletePost() {
        this.blogService.deletePost$((this.post as Post).id).subscribe({
            next: response => console.log(response),
            error: err => console.error(err),
        });
    }

    open(content: TemplateRef<unknown>, modalOptions: NgbModalOptions = {}) {
        this.modalService.open(content, modalOptions).result.then(
            result => {
                if (result === 'CONFIRM') {
                    this.deletePost();
                }
            },
            () => {}
        );
    }

    /* Accessor Methods */

    // heading
    get headingControl(): FormControl<string> {
        return this.newPostForm.controls.heading;
    }

    get headingControlValid() {
        return this.headingControl.touched && !this.headingControlInvalid;
    }

    get headingControlInvalid() {
        return (
            this.headingControl.touched &&
            (this.headingControl.hasError('required') || this.headingControl.hasError('heading'))
        );
    }

    // subHeading
    get subHeadingControl(): FormControl<string> {
        return this.newPostForm.controls.subHeading;
    }

    get subHeadingControlValid() {
        return this.subHeadingControl.touched && !this.subHeadingControlInvalid;
    }

    get subHeadingControlInvalid() {
        return (
            this.subHeadingControl.touched &&
            (this.subHeadingControl.hasError('required') ||
                this.subHeadingControl.hasError('subHeading'))
        );
    }

    // backgroundImage
    get backgroundImageControl(): FormControl<string> {
        return this.newPostForm.controls.backgroundImage;
    }

    get backgroundImageControlValid() {
        return this.backgroundImageControl.touched && !this.backgroundImageControlInvalid;
    }

    get backgroundImageControlInvalid() {
        return (
            this.backgroundImageControl.touched &&
            (this.backgroundImageControl.hasError('required') ||
                this.backgroundImageControl.hasError('backgroundImage'))
        );
    }

    // body
    get bodyControl(): FormControl<string> {
        return this.newPostForm.controls.body;
    }

    get bodyControlValid() {
        return this.bodyControl.touched && !this.bodyControlInvalid;
    }

    get bodyControlInvalid() {
        return (
            this.bodyControl.touched &&
            (this.bodyControl.hasError('required') || this.bodyControl.hasError('body'))
        );
    }
}
