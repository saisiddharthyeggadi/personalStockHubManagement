# Angular Learning Order Guide

## Purpose and Scope

This guide provides an order for reading files to understand how Angular works in StockHub Management. CSS and SCSS styling are out of scope. Component HTML templates are included because they help explain data display and event flow.

The current inventory data is static fixture data. The HTTP client and loading interceptor are configured, but API integration is planned for a later step.

## 1. File Reading Order

### A. Angular Bootstrap and Application

1. [`src/main.ts`](../src/main.ts) — Application startup via `bootstrapApplication` and configuration handoff.
2. [`src/app/app.ts`](../src/app/app.ts) — The root component and `RouterOutlet`.
3. [`src/app/app.html`](../src/app/app.html) — The root component template.
4. [`src/app/app.config.ts`](../src/app/app.config.ts) — Application-wide providers, including the Router, HttpClient, and interceptor.
5. [`src/app/app.routes.ts`](../src/app/app.routes.ts) — Application routes, shared layout, lazy loading, and 404 handling.

### B. Shared Data Types and Services

6. [`src/app/core/models/item.model.ts`](../src/app/core/models/item.model.ts) — Types for inventory items, pagination, and status values.
7. [`src/app/core/loading.service.ts`](../src/app/core/loading.service.ts) — A service that tracks the number of pending requests with a Signal.
8. [`src/app/core/loading.interceptor.ts`](../src/app/core/loading.interceptor.ts) — An interceptor that reflects HTTP request start and completion in the loading state.
9. [`src/app/core/toast.service.ts`](../src/app/core/toast.service.ts) — A service that manages adding and removing toast messages.

### C. Shared Layout and Child Components

10. [`src/app/layout/layout/layout.ts`](../src/app/layout/layout/layout.ts) — Shared page state and sidebar controls.
11. [`src/app/layout/layout/layout.html`](../src/app/layout/layout/layout.html) — Placement of the header, sidebar, page content, footer, and other shared elements.
12. [`src/app/layout/header/header.ts`](../src/app/layout/header/header.ts) — Header Signals, the user menu, and output events.
13. [`src/app/layout/header/header.html`](../src/app/layout/header/header.html) — Header event bindings.
14. [`src/app/layout/sidebar/sidebar.ts`](../src/app/layout/sidebar/sidebar.ts) — Menu definitions and the `open` input.
15. [`src/app/layout/sidebar/sidebar.html`](../src/app/layout/sidebar/sidebar.html) — Router links and active-route display.
16. [`src/app/layout/footer/footer.ts`](../src/app/layout/footer/footer.ts) and [`src/app/layout/footer/footer.html`](../src/app/layout/footer/footer.html) — The shared footer.
17. [`src/app/layout/loading-bar/loading-bar.ts`](../src/app/layout/loading-bar/loading-bar.ts) and [`src/app/layout/loading-bar/loading-bar.html`](../src/app/layout/loading-bar/loading-bar.html) — Display of the LoadingService state.
18. [`src/app/layout/toast-region/toast-region.ts`](../src/app/layout/toast-region/toast-region.ts) and [`src/app/layout/toast-region/toast-region.html`](../src/app/layout/toast-region/toast-region.html) — Displaying and dismissing ToastService notifications.
19. [`src/app/layout/page-header/page-header.ts`](../src/app/layout/page-header/page-header.ts) and [`src/app/layout/page-header/page-header.html`](../src/app/layout/page-header/page-header.html) — Displaying the title and breadcrumbs from route data or input values.

### D. Inventory Data and Reusable Components

20. [`src/app/items/data/items.data.ts`](../src/app/items/data/items.data.ts) — The static inventory fixtures currently in use and their derived values.
21. [`src/app/items/pipes/quantity.pipe.ts`](../src/app/items/pipes/quantity.pipe.ts) — Formatting quantities and units for display.
22. [`src/app/items/pipes/stock-status-label.pipe.ts`](../src/app/items/pipes/stock-status-label.pipe.ts) — Converting stock status codes into display labels.
23. [`src/app/shared/status-badge/status-badge.ts`](../src/app/shared/status-badge/status-badge.ts) and [`src/app/shared/status-badge/status-badge.html`](../src/app/shared/status-badge/status-badge.html) — A reusable component that selects a status badge based on its inputs.
24. [`src/app/shared/pagination/pagination.ts`](../src/app/shared/pagination/pagination.ts) and [`src/app/shared/pagination/pagination.html`](../src/app/shared/pagination/pagination.html) — Page-number calculation and page-change events.

### E. Dashboard

25. [`src/app/dashboard/dashboard.model.ts`](../src/app/dashboard/dashboard.model.ts) — Types used to display dashboard data.
26. [`src/app/dashboard/kpi-card/kpi-card.ts`](../src/app/dashboard/kpi-card/kpi-card.ts) and [`src/app/dashboard/kpi-card/kpi-card.html`](../src/app/dashboard/kpi-card/kpi-card.html) — A KPI card that receives values through inputs.
27. [`src/app/dashboard/dashboard/dashboard.ts`](../src/app/dashboard/dashboard/dashboard.ts) and [`src/app/dashboard/dashboard/dashboard.html`](../src/app/dashboard/dashboard/dashboard.html) — Dashboard data and how it is passed to child components.

### F. Inventory List, Details, and Withdrawal Requests

28. [`src/app/items/items.routes.ts`](../src/app/items/items.routes.ts) — Inventory list, details, edit, and creation routes.
29. [`src/app/items/item-list/item-list.ts`](../src/app/items/item-list/item-list.ts) — List data, pagination state, and navigation to details or requests.
30. [`src/app/items/item-list/item-list.html`](../src/app/items/item-list/item-list.html) — Inputs and event connections between the list screen, table, and pagination components.
31. [`src/app/items/item-table/item-table.ts`](../src/app/items/item-table/item-table.ts) — Inventory row inputs and request eligibility checks.
32. [`src/app/items/item-table/item-table.html`](../src/app/items/item-table/item-table.html) — Row display, detail links, and request event emission.
33. [`src/app/items/item-detail/item-detail.ts`](../src/app/items/item-detail/item-detail.ts) — Receiving the route ID, finding the inventory item, and navigating when it is not found.
34. [`src/app/items/item-detail/item-detail.html`](../src/app/items/item-detail/item-detail.html) — Displaying item details and reusable components.
35. [`src/app/requests/requests.routes.ts`](../src/app/requests/requests.routes.ts) — Withdrawal request routes.
36. [`src/app/requests/request-new/request-new.ts`](../src/app/requests/request-new/request-new.ts) and [`src/app/requests/request-new/request-new.html`](../src/app/requests/request-new/request-new.html) — A screen that receives `itemId` from a query parameter.

### G. Placeholder and Error Pages

37. [`src/app/admin/admin.routes.ts`](../src/app/admin/admin.routes.ts) — Admin route definitions.
38. [`src/app/shared/empty-page/empty-page.ts`](../src/app/shared/empty-page/empty-page.ts) and [`src/app/shared/empty-page/empty-page.html`](../src/app/shared/empty-page/empty-page.html) — Displaying route information on unimplemented pages.
39. [`src/app/shared/error-page/error-page.ts`](../src/app/shared/error-page/error-page.ts) and [`src/app/shared/error-page/error-page.html`](../src/app/shared/error-page/error-page.html) — Error pages such as 404 and 403.

### H. Verify Behavior with Tests

40. [`src/app/app.spec.ts`](../src/app/app.spec.ts) — Application startup, key routes, and navigation between routes.
41. The `*.spec.ts` files for the components you study or change — Unit tests for each component, service, and pipe. They are in the same folders as their corresponding files.

## 2. Learning Order for Angular Concepts, Methods, and Routes

1. **Application startup flow** — The application starts with `bootstrapApplication(App, appConfig)` in [`src/main.ts`](../src/main.ts), and the active route is rendered in the `RouterOutlet` in [`src/app/app.ts`](../src/app/app.ts).
2. **Providers and dependency injection** — Review `provideRouter`, `provideHttpClient`, and `withInterceptors` in [`src/app/app.config.ts`](../src/app/app.config.ts), then learn how services are obtained with `inject(...)`.
3. **Reading route definitions** — Learn `Routes`, `children`, `redirectTo`, `loadChildren`, `loadComponent`, `title`, `data`, and `**` (wildcard) in sequence. `/login` and `/forbidden` are outside the shared layout; the other main pages are inside it.
4. **Match routes to actual URLs** — `/` redirects to `/dashboard`. Inventory routes are `/items`, `/items/:id`, `/items/new`, and `/items/:id/edit`. Withdrawal request routes are `/requests`, `/requests/:id`, and `/requests/new?itemId=:id`. `/approvals`, `/notifications`, `/profile`, `/admin/users`, `/admin/users/new`, and `/admin/users/:id/edit` are currently placeholder pages. `/not-found` is inside the shared layout; `/login` and `/forbidden` are outside it. Other undefined URLs redirect to `/not-found`.
5. **Route order and component inputs** — Notice that more specific routes such as `new` and `:id/edit` are defined before `:id`. `withComponentInputBinding()` connects route parameters and query parameters to matching component inputs. Example: `RequestNew.itemId`.
6. **Components and templates** — Review `selector`, `imports`, and `templateUrl` in standalone components' `@Component` metadata. Trace how `{{ }}`, `@if` / `@for`, `[property]`, and `(event)` in HTML connect to the component class.
7. **Parent-child component communication** — `input()` / `input.required()` receive values from a parent; `output()` and `.emit(...)` send events back to it. Example: `ItemList` passes inventory items to `ItemTable`, which emits the selected request item to its parent.
8. **State management with Signals** — `signal()` stores state; read it by calling the signal and update it with `.set()` or `.update()`. `computed()` derives values from other state. See how state changes update the view alongside `OnPush`.
9. **Shared layout events** — Trace how `Layout.toggleSidebar()` changes the Sidebar input, how `Header.menuToggle` emits an event, and how the header's `toggleUserMenu()`, `closeOnOutsideClick()`, and `closeUserMenu()` work.
10. **Services and interceptor flow** — `LoadingService.start()` / `finish()` update the number of pending requests, and `isLoading` derives the display state. In `loadingInterceptor`, `finalize()` runs whether the HTTP request completes or errors. Toast notifications flow from `ToastService.show()` / `dismiss()` to the notification region.
11. **Inventory list state and calculations** — Follow the dependencies between `ItemList.itemSource`, `totalItems`, `totalPages`, `currentPage`, `from`, `to`, and `visibleItems`. Then review how `goToPage(page)` validates input and updates the page state.
12. **Pagination component event flow** — Review `Pagination.pageNumbers`, `canGoPrevious`, and `canGoNext`. Trace `requestPage(page)` to `pageChange.emit(page)` and back to the parent's `goToPage(page)`.
13. **Navigation from the inventory list to a request** — `ItemTable.isRequestEligible(item)` checks whether an item can be requested, and the template emits an event. The parent `ItemList.handleRequest(item)` calls `Router.navigate()` and navigates to the request page with an `itemId` query parameter.
14. **Detail page and reactive side effects** — Review the `ItemDetail.id` input, the inventory lookup in `computed()`, and the `effect()` that navigates to `/not-found` when the ID does not match an item.
15. **Pipes and display transformations** — Learn how templates call a pipe's `transform()`. `QuantityPipe` formats numbers and units; `StockStatusLabelPipe` converts stock status codes into display text.
16. **Verify behavior with tests** — Review component creation with `TestBed`, Router navigation, service state, and inputs/outputs. Start with route checks in [`src/app/app.spec.ts`](../src/app/app.spec.ts), then read the specs for components you change.
17. **Distinguish implemented features from planned ones** — Inventory search/sorting and API handling for request creation are not implemented yet. Do not confuse having an interceptor configured with actually making API calls.

### 3. Understanding Checklist

For each item, check the box only after you can explain the behavior in your own words and point to the code or test that supports your explanation. Understanding a project decision means you can describe its apparent purpose, its effect on the current app, and any limitation; do not guess at undocumented intent. If the rationale is not documented, mark it as unknown rather than inventing one.

| Done | Check | What success looks like |
|---|---|---|
| [ ] | Explain application startup. | Starting from [`src/main.ts`](../src/main.ts), you can describe how `App` and `appConfig` are bootstrapped and where the active route is rendered. |
| [ ] | Explain the app-wide providers. | You can locate Router and HTTP setup in [`src/app/app.config.ts`](../src/app/app.config.ts) and explain what `withComponentInputBinding()` and the loading interceptor add. |
| [ ] | Reconstruct the route tree. | Without relying on memory alone, you can explain the root redirect, which routes use the shared layout, which are outside it, how lazy-loaded routes work, and where an unknown URL goes. |
| [ ] | Predict route matching. | Given URLs such as `/items/new`, `/items/7`, `/items/7/edit`, and `/requests/new?itemId=7`, you can identify the matching route and explain why specific routes are listed before parameter routes. |
| [ ] | Trace route values into a component. | You can explain how the URL's `id` or `itemId` becomes a component input and identify where that value is read. |
| [ ] | Read a standalone component and its template together. | For one component, you can connect its `imports`, `templateUrl`, inputs, displayed values, and template event bindings to the class behavior. |
| [ ] | Explain parent-child communication. | You can trace a value from a parent through `input()` and an event back through `output().emit(...)`, using the item list and table as an example. |
| [ ] | Explain the state model used here. | You can distinguish writable `signal()` state from derived `computed()` values, describe `.set()` / `.update()`, and explain how the component's `OnPush` strategy fits the pattern. |
| [ ] | Trace a shared-layout interaction. | You can follow a sidebar toggle from the header event through `Layout` state into the Sidebar input, and explain how the user menu closes on outside click or Escape. |
| [ ] | Explain loading and notification services. | You can follow a request through the interceptor to `LoadingService.start()` and `finish()`, explain why `finalize()` matters, and trace a toast from `ToastService.show()` to dismissal. You also know that the app currently has no API integration using this setup. |
| [ ] | Explain the inventory data shape. | You can describe the `Item` type, where fixture data comes from, and how `availableQuantity` is derived from quantity and reserved quantity. |
| [ ] | Recalculate list pagination. | Given a list length and page number, you can explain `totalPages`, the current-page bounds, the `from` / `to` range, and how `visibleItems` is sliced. You know the current page size is 10. |
| [ ] | Trace pagination events end to end. | You can follow a page click from `Pagination.requestPage()` through `pageChange` to `ItemList.goToPage()` and explain what invalid page values do. |
| [ ] | Explain when an item can be requested. | You can state the exact conditions in `ItemTable.isRequestEligible(item)` and trace the selected item through `ItemList.handleRequest()` to the request URL's `itemId` query parameter. |
| [ ] | Explain the item detail lookup and failure path. | You can describe how the route ID is converted and matched against fixture data, and why an unknown ID navigates to `/not-found`. |
| [ ] | Explain display transformations. | You can identify when the quantity and stock-status pipes are used and describe how each transforms its input. |
| [ ] | Separate implemented screens from placeholders. | You can identify which pages show fixture/static content, which routes use an empty placeholder, and which behaviors (such as inventory filtering/sorting and API-backed request submission) are not implemented. |
| [ ] | Use tests as evidence. | You can find a test for a route or component behavior, explain what it verifies, and run the relevant test after a small local change. |
| [ ] | Make and verify a small Angular change. | You can make a narrowly scoped change to a component's behavior, update or add a focused test, and explain the data/event path affected without breaking unrelated routes. |

### Overall pass criteria

You are ready to say you understand the current Angular implementation when every applicable item above is checked, you can explain the startup and at least two end-to-end flows without simply reciting this guide, and you can point to code or tests for your claims. You should also be able to state the current boundaries—especially static fixture data, placeholder routes, and the absence of API integration. This confirms understanding of the current implementation, not features planned for later project steps.

## Change History

| Date | Author | Changes |
|---|---|---|
| 2026-12-16 | サイ | Organized the file and concept/method/route learning order around Angular behavior. |
| 2026-12-16 | サイ | Added a self-assessment checklist with observable success criteria for Angular behavior and project decisions. |
