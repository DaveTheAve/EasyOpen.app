import { Component } from "@angular/core";

@Component({
  selector: "easy-open-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"],
})
export class FooterComponent {
  popoverTitle = "Not just yet.";
  popoverMessage =
    "Sorry, it's been quite a bit since we last updated these sites. Please allow us some time to work on them before we enable these buttons.";
}
