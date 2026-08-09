import { Component } from "@angular/core";

@Component({
  selector: "easy-open-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent {
  title = this.getTagline();

  popoverTitle = "Want more? Spread the message!";
  popoverMessage =
    "If a sizable amount of people end up using this tool, I may very well build it out as a proper service!";

  getTagline(): string {
    const randomNumber = this.randomNumber(1, 31);

    if (randomNumber === 31) {
      document.body.classList.add("bg-gradient-animated-alt");
      return "Never gonna give you up. Never gonna let you down.";
    } else if (randomNumber <= 10) {
      return "Yes, it's over-engineered.";
    }

    return "Built with a bazooka.";
  }

  randomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max + 1 - min) + min);
  }
}
