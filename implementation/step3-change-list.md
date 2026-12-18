# Step 3 Review: Required Changes

The following changes are required or recommended based on `step3-review.md`. Items are listed in implementation order and should be limited to the scope of Step 3.

## 1. Item Detail

### 1.1 Validate the route item ID

- Update `src/app/items/item-detail/item-detail.ts`.
- Validate `this.id()` before converting it to a number.
- Reject empty strings and other invalid values.
- Use `Number.isNaN(Number(this.id()))` or a regular expression for numeric route IDs.
- Do not allow an empty ID to be interpreted as `0` and accidentally match an item whose ID is `0`.
- Preserve the existing redirect to `/not-found` when no item is found.

### 1.2 Move the route effect to the appropriate initialization lifecycle

- Move the `effect()` registration out of the constructor.
- Prefer an appropriate Angular field-initialization or lifecycle pattern that is compatible with required input signals.
- Confirm that `id` is initialized before it is read.
- Keep the existing behavior that redirects to `/not-found` when the item is missing.

### 1.3 Add a fallback for the quantity unit

- Update `src/app/items/item-detail/item-detail.html`.
- Verify that `item.unit` is present before it is passed to `QuantityPipe`.
- If `item.unit` is undefined or empty, display the quantity with a safe default unit, such as `個`.
- Do not change the underlying item data merely to provide presentation fallback.

### 1.4 Remove unused pipe imports

- Check `src/app/items/item-detail/item-detail.ts`.
- If `DecimalPipe` or `QuantityPipe` is not used by the item detail template, remove it from the `imports` array.
- Do not remove a pipe that is referenced in the template.

### 1.5 Tighten item visibility

- Change `protected readonly item` to `private readonly item` if the template does not directly reference it.
- Confirm that the template calls the item computed signal only through a public or protected member if Angular template access rules require it.

### 1.6 Preserve XSS protection

- Continue using Angular's normal template escaping.
- Do not introduce `innerHTML` or bypass Angular sanitization for `itemCode`, `name`, `categoryName`, `maker`, `spec`, or `note`.
- If formatted HTML is intentionally added in a future step, use Angular sanitization and document why it is safe.

## 2. Item List

### 2.1 Rename the requested item code signal

- Update `src/app/items/item-list/item-list.html`.
- Rename `requestedItemCode` to a clearer name such as `targetItemCode` if the variable represents a selected or requested item.
- Alternatively, separate UI state from the value:
  - Use an `isRequestingItem`-style state signal for whether the request flow is active.
  - Use the item code signal only for the item code value.
- Update any matching TypeScript references.

### 2.2 Enable search filters

- Update `src/app/items/item-list/item-list.html`.
- Remove the fixed `disabled` attributes from the search text box, dropdown, and checkbox.
- Make each control dynamic if loading or invalid state requires it to be temporarily disabled.
- Confirm that users can enter filter values in the initial Step 3 UI.

### 2.3 Enable page-size selection

- Remove the fixed `disabled` attribute from the page-size `<select>`.
- Keep it disabled only while a real loading operation is in progress, if such a state exists.
- Use the selected page size through the existing component state rather than leaving it presentational.

### 2.4 Enable actionable buttons appropriately

- Review the fixed `disabled` attributes on the new-registration, search, clear, and related item-list buttons.
- Enable controls that are supported by Step 3.
- If a control is intentionally not implemented in this step, keep it disabled and use clear, accurate text such as a future-step label.
- Avoid hiding or disabling a control without an implementation-state condition.

### 2.5 Verify form state implementation

- If loading or searching state is introduced, use signals or existing Angular state rather than fixed HTML attributes.
- Ensure filter inputs and actions remain usable when loading is complete.
- Do not add functionality beyond the Step 3 assignment scope.

### 2.6 Consider the requested-item DOM update

- Keep the `@if (requestedItemCode(); as itemCode)` pattern unless profiling or implementation evidence shows a problem.
- Do not add `trackBy` or more complex data structures solely based on speculation.
- If the signal is likely to update at a high frequency, simplify the template state or cache the computed value.

## 3. Page Header

### 3.1 Define explicit input defaults or required inputs

- Update `src/app/layout/page-header/page-header.ts`.
- Decide whether `pageTitle` and `breadcrumbs` are optional or required.
- Prefer explicit behavior:
  - Use `input.required<string>()` for a title that every caller must provide, or
  - Keep `input('')` and `input<string[]>([])` with an intentional empty-state fallback.
- Do not leave `breadcrumbs` as an unspecified optional array if an empty array is the intended default.

### 3.2 Simplify route-data initialization

- Review `toSignal(this.route?.data ?? of({}), { initialValue: this.route?.snapshot.data ?? {} })`.
- Ensure it is guaranteed that `ActivatedRoute` is available by the time the signal is initialized.
- Keep the fallback only if route data may genuinely be unavailable.
- Do not add constructor-only or `ngOnInit` logic if the existing signal-based implementation is already reliable.

### 3.3 Make route-data access type-safe

- Avoid unsafe casting of `routeData()` directly to `Data` where a typed route-data interface can be used.
- Validate `title` as a string before using it.
- Validate `breadcrumbs` as an array of strings before using it.
- Preserve valid empty arrays if empty breadcrumbs are intentional.

### 3.4 Define breadcrumb fallback behavior

- Decide and implement a consistent rule:
  - An empty route breadcrumb array means no breadcrumbs, or
  - The component input fallback is used.
- Apply that rule consistently in `resolvedBreadcrumbs`.
- Document the selected behavior only if it is not obvious from the implementation.

## 4. Empty Page

### 4.1 Replace unsafe route-data access

- Update `src/app/shared/empty-page/empty-page.ts`.
- Replace direct string-key access and `as string` casting for `snapshot.data['title']` with a guarded check.
- Read the title only if it is a non-empty string.
- Otherwise, use the existing fallback title `未実装画面`.

### 4.2 Avoid speculative lifecycle changes

- Use `inject(ActivatedRoute)` or `ngOnInit` only if the project needs route data to update after navigation.
- Do not add try/catch or lifecycle code solely as speculative error handling.
- Preserve the existing `ChangeDetectionStrategy.OnPush` behavior if data is static.
- Keep route-title resolution simple and readable.

### 4.3 Add a typed route-data shape

- Define a local interface or route data type for the empty-page title.
- Use that type consistently instead of arbitrary string-key access.

## 5. Pagination

### 5.1 Establish invalid-page behavior

- Update `src/app/shared/pagination/pagination.ts`.
- Choose and implement one consistent behavior for invalid `page` or `totalPages` values:
  - Ignore the request and emit nothing, or
  - Clamp `page` to the valid `1..totalPages` range and emit the normalized value.
- Do not silently leave one invalid-input path with unclear behavior.
- If invalid input is not expected from normal UI use, add a clear guard and optionally emit an error event.

### 5.2 Align validation and navigation

- Check integer, minimum, and maximum values for both `page` and `totalPages`.
- Ensure `canGoPrevious` and `canGoNext` are based on validated `currentPage` and `totalPages` values.
- Keep navigation behavior consistent with the page-number list.

### 5.3 Simplify redundant pagination logic

- Remove `this.pageNumbers().length > 0` from `canGoPrevious` if it is not needed:
  - `canGoPrevious` should test `currentPage() > 1`.
- Confirm `canGoNext` tests `currentPage() < totalPages()`.
- Do not calculate navigation availability from an empty page-number array.

### 5.4 Confirm Angular input compatibility

- Check the project's Angular version before changing `input.required<number>()`.
- Keep `input.required<number>()` if the project uses Angular 17 or newer.
- Otherwise, replace it with the supported `input<number>()` API and enforce required values at the parent/component boundary.

### 5.5 Verify page-number behavior

- Confirm `pageNumbers` displays up to five valid page numbers.
- Verify behavior at page 1, the final page, and when `totalPages < 5`.
- Confirm that `start` always falls inside the valid page range.
- Add a short explanatory variable or comment if the `Array.from` range calculation remains difficult to read.

### 5.6 Remove duplicated guidance

- Implement only one pagination validation strategy.
- Do not add both console logging and an error output for the same invalid-input condition unless both are required by the design.

## 6. Code Quality and Formatting

- Run the project ESLint/Prettier checks.
- Fix formatting inconsistencies in the item-detail and item-list templates.
- Keep changes small and follow existing Angular naming and standalone-component patterns.
- Do not refactor unrelated components or services.

## 7. Optional Cleanup

These items are lower priority and should be changed only if they improve the implementation without expanding Step 3 scope:

- Add comments or documentation that clarify non-obvious route-data and pagination logic.
- Rename the item-detail item signal or requested item code signal for clearer intent.
- Verify whether `item()` performs only a local lookup or may perform expensive work.
- Add caching or lazy loading only if actual profiling shows a performance issue.
- Do not delegate every button to a separate service or component unless the Step 3 design explicitly requires that abstraction.
- Do not add `trackBy` for primitive or static template values without a measured need.

## 8. Verification

After applying the changes, verify:

- The item detail route rejects empty and invalid IDs.
- Valid item IDs still render the item detail.
- Missing items still redirect to `/not-found`.
- Item quantity units fall back safely when `unit` is missing.
- Item-list search filters, page-size selection, and supported buttons are usable.
- Page-header titles and breadcrumbs resolve correctly for route data and component inputs.
- Empty-page routes display either the route title or `未実装画面`.
- Pagination handles page 1, the last page, invalid page values, and fewer than five total pages.
- Angular lint and build checks pass.

## 9. Easy-to-Understand Review Summary

### 9.1 Main points to fix

- **Item detail ID:** Check the route ID before converting it to a number so an empty or invalid ID cannot match item ID `0`.
- **Item detail unit:** Display a default unit, such as `個`, when `item.unit` is missing.
- **Item detail lifecycle:** Initialize `effect()` in an appropriate place instead of registering route logic directly in the constructor.
- **Item list controls:** Remove fixed `disabled` attributes from search filters, page-size selection, and supported action buttons.
- **Route data:** Validate route titles and breadcrumb values before using them; do not rely on unchecked type casts.
- **Pagination:** Define clear behavior for invalid page values and keep previous/next navigation consistent with the valid page range.
- **Unused code:** Remove unused pipe imports and unused or duplicated pagination conditions.

### 9.2 Lower-priority improvements

- Use clearer names for item signals and requested item codes.
- Add a typed route-data interface for the page header and empty page.
- Choose a consistent default for optional page titles and breadcrumbs.
- Simplify the page-number calculation only if it improves readability.
- Confirm that the Angular version supports `input.required<number>()`.
- Add comments only where route-data or pagination logic is not obvious.

### 9.3 Items that do not need changes

- Most of the reviewed files have no specific findings.
- Dashboard components, layout components, request components, table components, pipes, routes, and shared status/error components are generally acceptable.
- Angular's normal template escaping provides protection for ordinary text binding.
- The review does not identify a required security fix, such as HTML injection or secret exposure.
- Do not add caching, `trackBy`, extra lifecycle handling, service delegation, or complex abstractions unless a real requirement or measured issue is found.

### 9.4 What this review means in simple terms

- **Fix real behavior issues:** invalid item IDs, missing quantity units, disabled item-list controls, unsafe route data, and unclear pagination input handling.
- **Clean up only when useful:** remove unused imports, improve naming, and simplify redundant conditions.
- **Keep the scope limited:** do not implement features or redesign components that Step 3 does not require.
- **Verify the result:** use valid and invalid item IDs, test the item-list controls, test pagination boundaries, and run lint and build checks.