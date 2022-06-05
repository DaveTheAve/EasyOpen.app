import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  title:string = this.getTagline();

  popoverTitle:string = 'Want more? Spread the message!';
  popoverMessage:string = 'If a sizable amount of people end up using this tool, I may very well build it out as a proper service!';

  constructor() {}

  ngOnInit(): void {}

  getTagline(): string {
    let randomNumber = this.randomNumber(1, 31);

    if(randomNumber === 31) {
      document.body.classList.add('bg-gradient-animated-alt');
      return 'Never gonna give you up. Never gonna let you down.';
    } else if(randomNumber <= 10) {
      return 'Yes, it\'s over-engineered.';
    }

    return 'Built with a bazooka.';
  }

  randomNumber(min:number, max:number) {
    return Math.floor(Math.random() * ((max + 1) - min) + min);
  }
}
