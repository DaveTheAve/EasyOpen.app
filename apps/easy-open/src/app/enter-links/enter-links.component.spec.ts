import { ComponentFixture, TestBed } from "@angular/core/testing";

import { EnterLinksComponent } from "./enter-links.component";

describe("EnterLinksComponent", () => {
  let component: EnterLinksComponent;
  let fixture: ComponentFixture<EnterLinksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnterLinksComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterLinksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
