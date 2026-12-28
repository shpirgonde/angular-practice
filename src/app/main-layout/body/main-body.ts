import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-body',
  styleUrl: './main-body.scss',
  templateUrl: './main-body.html',
  imports: [RouterOutlet],
})
export class MainBody {

  isExpanded = input(false);
  screenWidth = input(0);

  getBodyclass(): string {
    let styleClass = '';
    if (this.isExpanded() && this.screenWidth() > 768) {
      styleClass = 'body-trimmed';
    }
    else if (this.isExpanded() && this.screenWidth() <= 768 && this.screenWidth() > 0) {
      styleClass = 'body-md-screen';
    }
    return styleClass;
  }
}
