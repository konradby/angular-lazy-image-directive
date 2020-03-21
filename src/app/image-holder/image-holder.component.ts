import { Component, Input } from '@angular/core';
import { ImageInfo } from '../images/images.model';

@Component({
  selector: 'app-image-holder',
  templateUrl: './image-holder.component.html',
  styleUrls: ['./image-holder.component.scss']
})
export class ImageHolderComponent {
  @Input() imageInfo: ImageInfo;
}
