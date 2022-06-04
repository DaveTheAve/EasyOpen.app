import { Component } from '@angular/core';
import { animate, style, transition, trigger } from "@angular/animations";

@Component({
  selector: 'app-root',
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
  ensureProtocolExists:boolean = true;

  providedLinks:string = '';
  linksToGenerate:string[] = [];

  constructor() {}

  generateLinks() {
    this.showGeneratedLinks = false;

    if(this.providedLinks.length === 0) {
      return;
    }

    // Filter out empty lines and update textarea input
    this.linksToGenerate = this.providedLinks
      .split('\n')
      .map(link => link.trim())
      .filter(function(e){return e})
      .map(link => {
        if(this.ensureProtocolExists && !this.isValidURL(link)) {
          return 'http://' + link;
        }

        return link;
      })
    ;
    this.providedLinks = this.linksToGenerate.join('\n');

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

  isValidURL(str: string) {
    let a = document.createElement('a');
    a.href = str;
    return (a.host && a.host != window.location.host);
  }
}
