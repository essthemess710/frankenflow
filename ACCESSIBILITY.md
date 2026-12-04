# Accessibility Checklist

## Keyboard Navigation

- [x] All navigation tabs are reachable via Tab key
- [x] All buttons are keyboard-activatable (Enter/Space)
- [x] Form inputs (textarea, range sliders, text inputs) are keyboard-navigable
- [x] Focus styles are visible (`:focus-visible` outline at 2px with offset)
- [x] No keyboard traps (users can tab out of all components)

## ARIA

- [x] Navigation uses `role="navigation"` and `aria-label="Main navigation"`
- [x] Active tab marked with `aria-current="page"`
- [x] Buttons have `aria-label` where text alone is insufficient
- [x] Cards with click handlers have `role="button"` or `role="region"` where appropriate

## Semantic HTML

- [x] Buttons use `<button>` elements, not `<div>` with click handlers
- [x] Form inputs have associated labels (via `aria-label` for compact UI)
- [x] Headings are properly nested (h1 → h2 → h3)

## Color & Contrast

- [x] Text color on dark backgrounds meets WCAG AA minimum (checked via design system)
- [x] Interactive elements have visible hover/focus states
- [x] Color is not the only indicator of state (badges also include text/icons)

## Screen Reader Considerations

- [x] Button labels describe actions ("Load fictional demo data", "Run optimizer", etc.)
- [x] Badge content is text, not just color
- [x] Export confirmation dialog has explicit "Yes, Export" / "Cancel" buttons

## Known Limitations

- Range slider value is displayed visually but not announced on change (would need live region)
- Opportunity cards expand/collapse without ARIA-expanded attribute (minor enhancement)
- No high-contrast mode specific styling (browser defaults apply)

## Testing Done

Manual keyboard-only navigation through all five views. All interactive elements are reachable and activatable without a mouse.

## Future Enhancements

- Add `aria-expanded` to collapsible cards
- Add `aria-live` region for optimizer result updates
- Test with actual screen readers (NVDA, JAWS, VoiceOver)
- Add skip-to-content link for header
