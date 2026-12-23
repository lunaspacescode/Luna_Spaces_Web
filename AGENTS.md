# Luna Spaces project rules

- Plain HTML, CSS and JavaScript; no framework or build step.
- `js/config.js` is the single source of truth for business details, contact details, properties, room data, photos and policies.
- Never hardcode phone numbers, addresses, prices, times or domain values elsewhere.
- Never invent facts. Use `[ADD ...]` or `[CONFIRM ...]` placeholders.
- Only three properties: Luna Spaces Hotel Bela Goa, Luna Spaces Blues and Luna Spaces Riva.
- No instant booking or online payment. Use "Send Enquiry" or "Check Availability".
- Preserve cream/navy/gold/sage/sand colors, Playfair Display/Inter, responsive light/dark modes and accessibility.
- Do not expose or commit a Supabase service_role key. Only the anon key belongs in `js/config.js`.
