# Migration notes — what changed and why

| AngularJS 1.8 (`legacy/`) | Angular 21 (`modern/`) | Why it matters to the client |
|---|---|---|
| `angular.module('ticketsApp', [])` | Standalone `App` + `bootstrapApplication` (no NgModule) | Less boilerplate, tree-shakable |
| `TicketService` holding a shared mutable array | `TicketStore` with a private `signal<Ticket[]>`, read-only public signal, immutable `update()` | No hidden mutations; predictable UI updates |
| `$scope.openCount()` re-run on **every digest** | `computed(() => …)` recalculated only when tickets change | Performance on large lists |
| `TicketsCtrl` + `$scope` | `TicketsComponent`, `inject(TicketStore)`, component signals | Typed, testable, no `$scope` |
| `ng-repeat … track by t.id` + `filter:visible` | `@for (t of visible(); track t.id)` + `computed` filter | Built-in control flow, faster diffing |
| `ng-if` | `@if` | Same |
| `priorityLabel` filter | Pure `PriorityLabelPipe` with a typed `Record<Priority, string>` | Type safety; runs only on input change |
| `ng-model` two-way binding | Signal + `[value]`/`(input)` (explicit data flow) | Easier to reason about; ready for Signal Forms |
| Digest cycle change detection | `ChangeDetectionStrategy.OnPush` + signals | Fewer checks |
| No tests | 7 Vitest specs: store, pipe, component render, filter toggle, form add | Proof the behaviour was kept |
| No accessibility labels | `aria-label` on inputs/buttons | WCAG basics |

## How a real client upgrade is run (the paid process)
1. **Audit** (fixed price): versions, dependency blockers, test coverage, risk list, effort estimate.
2. **Safety net first:** add tests around current behaviour before changing code.
3. **Migrate in slices:** one feature/module at a time; for AngularJS, either a hybrid app (`@angular/upgrade`) or a strangler-style rewrite behind routes — chosen in the audit.
4. **Each slice:** build passes, tests pass, client accepts on a staging branch.
5. **Hand-over:** change notes and a short guide for the client's team.
