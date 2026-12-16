<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep I18nProvider around the root Outlet so every existing page and shared component can access translations.
- Render SiteHeader once inside the root I18nProvider, not in leaf pages, so search and language/theme controls remain available after navigation.
- Restore browser theme preferences in an effect and change semantic CSS tokens via html.light to preserve SSR-safe rendering and consistent page colors.
- The logo comes from one pointer imported in src/components/brand.tsx; swap that import to change it everywhere.
- Sidebar navigation reuses catalog service routes and the existing /offres route with a validated operator search parameter; new offers remain in the shared catalog.
- Keep confirmed product rows in the shared catalog and scoped artwork identities in product-pages; service leaf routes reuse StoreProductPage for consistent selection without duplicate routes or offers.
- New recharge games may opt into previewArtwork while offers are unconfirmed; use lossless currency asset copies with verified identical decoded pixels to reduce transfer size without altering artwork.
- Package labels and quantities are literal supplied strings, and formatTnd/buildProductOrderMessage drive purchase summaries and WhatsApp handoffs so displayed and ordered prices cannot diverge.
- Subscription product taxonomy is inherited from its shared catalog subsection so filters and service categories cannot drift while existing routes stay stable.
- Share operator image pointers between sidebar and plan tabs so their artwork stays identical without changing other operators.
- Streaming browsing cards derive from existing catalog subsections, separately from confirmed product inventory, so unknown prices and availability are never fabricated.
- Edition pages reuse StoreProductPage with per-product artwork and the shared canPurchase guard; unavailable or unpriced products never create purchase links.
- Featured Deals destinations live in one small config and read artwork and prices from the shared catalog so homepage promotions cannot drift from product pages.
- Mount the logo intro once at the root, read session storage only in an effect, skip reduced-motion visitors, and dismiss without blocking interaction.
- GTA VI editions are grouped by a per-product platform attribute and shown only after a platform is picked; each edition keeps its own price and availability.

- Homepage and sidebar recharge navigation consume one shared ordered game list to prevent ordering drift while preserving route IDs.
- Catalog and operator orders share the browser-safe money formatter so TND totals remain consistent without circular imports.
