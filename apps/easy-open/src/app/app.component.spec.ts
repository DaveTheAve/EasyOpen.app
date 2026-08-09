import { NO_ERRORS_SCHEMA } from "@angular/core";
import { TestBed, async } from "@angular/core/testing";
import { FormsModule } from "@angular/forms";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BsModalService } from "ngx-bootstrap/modal";
import { AppComponent } from "./app.component";

describe("AppComponent", () => {
  const modalService = {
    show: jest.fn(),
  };

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [BrowserAnimationsModule, FormsModule],
      providers: [{ provide: BsModalService, useValue: modalService }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  }));

  it("should create the app", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it("normalizes scheme-less HTTP(S) links and drops unsafe input", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    app.providedLinks =
      "example.com\nlocalhost:4200\nhttps://angular.dev\nmailto:test@example.com\njavascript:alert(1)\nftp://example.com";

    app.generateLinks();

    expect(app.linksToGenerate).toEqual([
      "https://example.com/",
      "https://localhost:4200/",
      "https://angular.dev/",
    ]);
    expect(app.providedLinks).toBe(
      "https://example.com/\nhttps://localhost:4200/\nhttps://angular.dev/"
    );
    expect(app.showGeneratedLinks).toBe(true);
  });

  it("does not add a scheme when the option is disabled", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    app.ensureProtocolExists = false;
    app.providedLinks = "example.com\nhttp://example.com";

    app.generateLinks();

    expect(app.linksToGenerate).toEqual(["http://example.com/"]);
  });

  it("opens each generated link without an opener relationship", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    const openedWindow = { opener: window } as unknown as Window;
    const openSpy = jest.spyOn(window, "open").mockReturnValue(openedWindow);
    app.linksToGenerate = ["https://example.com/"];

    app.openLinksConfirmed();

    expect(openSpy).toHaveBeenCalledWith(
      "https://example.com/",
      "_blank",
      "noopener,noreferrer"
    );
    expect(openedWindow.opener).toBeNull();
    openSpy.mockRestore();
  });
});
