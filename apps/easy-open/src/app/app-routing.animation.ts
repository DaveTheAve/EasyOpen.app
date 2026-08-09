import {
  trigger,
  animate,
  style,
  group,
  query,
  transition,
} from "@angular/animations";

export const routerTransition = trigger("routerTransition", [
  transition("* <=> *", [
    /* order */
    /* 1 */ query(
      ":enter, :leave",
      style({ position: "fixed", width: "100%" }),
      { optional: true }
    ),
    /* 2 */ group([
      // block executes in parallel
      query(
        ":enter",
        [
          style({ opacity: 0, transform: "translateX(100%)" }),
          animate(
            "0.2s ease-in-out",
            style({ opacity: 0.5, transform: "translateX(0%)" })
          ),
        ],
        { optional: true }
      ),
      query(
        ":leave",
        [
          style({ opacity: 0.5, transform: "translateX(0%)" }),
          animate(
            "0.2s ease-in-out",
            style({ opacity: 0, transform: "translateX(-100%)" })
          ),
        ],
        { optional: true }
      ),
    ]),
  ]),
]);
