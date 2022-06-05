import {Component, TemplateRef} from '@angular/core';
import { animate, state, style, transition, trigger } from "@angular/animations";
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

import { routerTransition } from './app-routing.animation';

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
    routerTransition
  ],
})
export class AppComponent {
  modalRef?: BsModalRef;

  showGeneratedLinks:boolean = false;
  ensureProtocolExists:boolean = true;

  providedLinks:string = '';
  linksToGenerate:string[] = [];

  constructor(private modalService: BsModalService) {}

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

    if(this.providedLinks.length === 0) {
      return;
    }

    this.showGeneratedLinks = true;

    this.scrollToId('generated-links-section');
  }

  openLinksConfirmed() {
    if (this.modalRef) {
      this.modalRef.hide();
    }

    for(let link of this.linksToGenerate) {
      window.open(link, '_blank');
    }
  }

  openLinks(template: TemplateRef<any>) {
    if(this.linksToGenerate.length > 5) {
      this.modalRef = this.modalService.show(template, { class: 'modal-sm' });
      return;
    }
    return this.openLinksConfirmed()
  }

  scrollToId(id: string) {
    if(!this.showGeneratedLinks) {
      id = 'app'; // Scroll to top if no links are generated
      // return;
    }

    const element = document.getElementById(id);

    if(element) {
      setTimeout(() => {
        element.scrollIntoView({block: "start", behavior: "smooth"});
      }, 100);
    }
  }

  isValidURL(str: string) {
    let a = document.createElement('a');
    a.href = str;
    return (a.host && a.host != window.location.host);
  }
}
