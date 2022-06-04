import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  popoverTitle:string = 'Want more? Spread the message!';
  popoverMessage:string = 'If a sizable amount of people end up using this tool, I may very well build it out as a proper service!';

  constructor() {}

  ngOnInit(): void {}
}
