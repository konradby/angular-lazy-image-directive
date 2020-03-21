import { Directive, ElementRef, HostBinding, Input, Renderer2 } from "@angular/core";

/*
  Add this CSS to your global css file in order to show spinner!
  Customize it if you want!

  @keyframes lazy-load-spinner {
    to {transform: rotate(360deg);}
  }

  .lazy-load-spinner::before {
    content: '';
    box-sizing: border-box;
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    margin-top: -10px;
    margin-left: -10px;
    border-radius: 50%;
    border: 2px solid #ccc;
    border-top-color: #000;
    animation: lazy-load-spinner .6s linear infinite;
  }
*/

@Directive({
  selector: "[appLazyImage]"
})
export class LazyImageDirective {
  @HostBinding("attr.src") srcAttr = null;
  @Input() src: string;
  @Input() rootMargin = "200px";
  @Input() showLoader = true;
  @Input() showFade = true;
  @Input() fadeTransitionTime = "400ms";

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.maybeAddFade();
    this.maybeAddLoader();
  }

  ngAfterViewInit() {
    this.canLazyLoad() ? this.lazyLoadImage() : this.loadImage();
  }

  private maybeAddFade() {
    this.renderer.setStyle(
      this.el.nativeElement,
      "transition",
      `${this.fadeTransitionTime} ease-in-out`
    );

    if (this.showFade && !this.showLoader) {
      this.renderer.setStyle(this.el.nativeElement, "opacity", "0");
    }
  }

  private maybeAddLoader() {
    if (!this.showLoader) {
      return;
    }

    this.addLoader();
  }

  private addLoader(): void {
    this.renderer.setStyle(this.el.nativeElement, "position", "relative");
    this.renderer.addClass(this.el.nativeElement, "lazy-load-spinner");
  }

  private removeLoader(): void {
    this.renderer.removeClass(this.el.nativeElement, "lazy-load-spinner");
  }

  private canLazyLoad() {
    return window && "IntersectionObserver" in window;
  }

  private lazyLoadImage() {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(({ isIntersecting }) => {
          if (isIntersecting) {
            this.loadImage();
            obs.unobserve(this.el.nativeElement);
          }
        });
      },
      { rootMargin: this.rootMargin }
    );
    obs.observe(this.el.nativeElement);
  }

  private loadImage() {
    this.removeLoader();

    if (this.showFade) {
      this.renderer.setStyle(this.el.nativeElement, "opacity", "0");
    }

    this.srcAttr = this.src;

    if (this.showFade) {
      this.renderer.setStyle(this.el.nativeElement, "opacity", "1");
    }
  }
}
