import { Component, TemplateRef } from "@angular/core";
import { animate, style, transition, trigger } from "@angular/animations";
import { BsModalService, BsModalRef } from "ngx-bootstrap/modal";

import { routerTransition } from "./app-routing.animation";

@Component({
  selector: "easy-open-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
  animations: [
    trigger("openClose", [
      transition("void => *", [
        style({ opacity: 0 }),
        animate(500, style({ opacity: 1 })),
      ]),
      transition("* => void", [animate(500, style({ opacity: 0 }))]),
    ]),
    routerTransition,
  ],
})
export class AppComponent {
  modalRef?: BsModalRef;

  showGeneratedLinks = false;
  ensureProtocolExists = true;

  providedLinks = "";
  linksToGenerate: string[] = [];

  constructor(private modalService: BsModalService) {}

  generateLinks(): void {
    this.showGeneratedLinks = false;

    if (this.providedLinks.length === 0) {
      return;
    }

    // Keep only absolute HTTP(S) URLs. A missing scheme is normalized to HTTPS
    // when the corresponding UI switch is enabled.
    this.linksToGenerate = this.providedLinks
      .split(/\r?\n/)
      .map((link) => link.trim())
      .filter(Boolean)
      .map((link) => this.normalizeLink(link))
      .filter((link): link is string => link !== null);
    this.providedLinks = this.linksToGenerate.join("\n");

    if (this.providedLinks.length === 0) {
      return;
    }

    this.showGeneratedLinks = true;

    this.scrollToId("generated-links-section");
  }

  openLinksConfirmed(): void {
    if (this.modalRef) {
      this.modalRef.hide();
    }

    for (const link of this.linksToGenerate) {
      const openedWindow = window.open(link, "_blank", "noopener,noreferrer");

      if (openedWindow) {
        openedWindow.opener = null;
      }
    }
  }

  openLinks(template: TemplateRef<unknown>): void {
    if (this.linksToGenerate.length > 5) {
      this.modalRef = this.modalService.show(template, { class: "modal-sm" });
      return;
    }
    this.openLinksConfirmed();
  }

  scrollToId(id: string): void {
    if (!this.showGeneratedLinks) {
      id = "app"; // Scroll to top if no links are generated
      // return;
    }

    const element = document.getElementById(id);

    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ block: "start", behavior: "smooth" });
      }, 100);
    }
  }

  private normalizeLink(link: string): string | null {
    const hasProtocol = /^[a-z][a-z\d+.-]*:/i.test(link);
    const looksLikeHostAndPort = /^[^/:\s]+:\d+(?:\/|$)/.test(link);
    const candidate =
      this.ensureProtocolExists && (!hasProtocol || looksLikeHostAndPort)
        ? `https://${link.replace(/^\/\//, "")}`
        : link;

    try {
      const url = new URL(candidate);
      return url.protocol === "http:" || url.protocol === "https:"
        ? url.toString()
        : null;
    } catch {
      return null;
    }
  }
}
