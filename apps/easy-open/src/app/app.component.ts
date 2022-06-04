import { Component } from '@angular/core';
import { animate, style, transition, trigger } from "@angular/animations";

@Component({
  selector: 'easy-open-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('openClose', [
      transition('void => *', [
        style({opacity: 0}),
        animate(500, style({opacity: 1}))
      ]),
      transition('* => void', [
        animate(500, style({opacity: 0}))
      ])
    ]),
  ],
})
export class AppComponent {
  showGeneratedLinks:boolean = false;
  msg:string = '';
  linksToGenerate: string[] = [];

  constructor() {}

  generateLinks() {
    this.showGeneratedLinks = false;

    if(this.msg.length === 0) {
      return;
    }

    this.linksToGenerate = this.msg.split('\n');
    this.showGeneratedLinks = true;
  }

  openLinks() {
    for(let link of this.linksToGenerate) {
      window.open(link, '_blank');
    }
  }

  scrollToId(id: string) {
    const element = document.getElementById(id);

    if(element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }
}
