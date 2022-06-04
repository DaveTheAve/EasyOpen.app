import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  popoverTitle:string = 'Not just yet.';
  popoverMessage:string = 'Sorry, it\'s been quite a bit since we last updated these sites. Please allow us some time to work on them before we enable these buttons.';

  constructor() {}

  ngOnInit(): void {}
}
