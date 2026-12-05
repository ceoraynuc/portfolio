# Third reference: money app UI (`frames-money/`)

Rayyan shared a recording of a Flutter UI demo of a money/transfer app. Copy its **look, layout and animations** for his expense/debt tracker app. Don't copy its name ("DailyFlutterUI"), the card brand logo, or the avatar artwork (use generated initials or original avatars).

## Visual style
- Strict monochrome: true black and white, grays for secondary text. Green only for incoming money (e.g. "+$64.50"), a muted tag for "Pending".
- Rounded everything: big rounded cards, pill buttons, circular icon buttons with thin borders.
- Clean modern sans (SF-like / Inter / Plus Jakarta), large bold numbers.
- A **floating bottom nav pill** (black, 4 icons, the active one inside a white/gray circle) hovering above the content.

## Screens in the recording
1. **Home:** "Hello <name>" with search and + circle buttons, "Available balance" with a huge number, a big rounded card, then "Recent transactions" list (icon in a circle, title, time, amount; incoming amounts in green).
2. **Transfers:** black top area with title + QR button, a **Send / Request segmented toggle** (white pill slides between them), "Quick send" row of round avatars with names and a dashed "+ New" circle. Below, a white sheet with 4 round action buttons (To bank · Pay by QR · Split bill · Exchange), a **"Scheduled"** card (date badge "NOV 12", title, subtitle "Holiday fund · Weekly", amount, "In 2 days"), and **"Activity"** grouped by Today / Yesterday (avatar, name, "Sent · Rent · 10:41pm", amount, Pending tag).
3. **Send money:** black screen, back button, title, "To <person>" chip with avatar, a **huge centered amount** that animates digit by digit as you type, "Balance … after this" small text, category chips (Coffee · Dinner · Rent · Gift, the selected one outlined), a **custom number keypad** (1–9, ., 0, ⌫), and a **"Slide to send $X" slider** at the bottom; the knob slides, then turns into a loading animation.
4. **Success:** a check mark in a circle pops in, big amount "$5,954.00", "Sent to <person>", a details list (To, For, Arrives, Reference), and a full-width "Done" pill.

## Motion
Smooth spring animations everywhere: the toggle pill sliding, the black header collapsing as the list scrolls up, rows fading/sliding in, numbers rolling when they change, the slide-to-confirm knob, the success check popping in, and screens sharing elements (hero transitions) between list → detail.
