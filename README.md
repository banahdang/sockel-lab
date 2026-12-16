# Plywood Configurator

Design a plywood piece in the browser, see it in 3D, and get a live price and cut list.
A front page leads to four test products: Podium, Bench, Display cabinet and Display table.

Add `&internal` to a configurator URL to see what customers do not: the joinery choice, cost breakdown and cut list.

## Run

    npm install
    npm run dev      # local preview
    npm test         # geometry and pricing checks
    npm run build    # production build in dist/

## Where things live

| To change | Edit |
| --- | --- |
| Brand name, lead time | `src/config/site.ts` |
| All customer-facing text, English and Swedish | `src/i18n.tsx` |
| Logo | `src/components/Logo.tsx`, `public/logo.svg`, `public/favicon.svg` |
| Prices, sheet size, thicknesses, finishes, margin, VAT | `src/config/pricing.ts` |
| A product's size ranges or construction | `src/products/<product>.ts` |
| Add a product | new file in `src/products/`, then list it in `src/products/index.ts` |
| How the price is calculated | `src/core/quote.ts` |
| Screen layout and 3D view | `src/App.tsx`, `src/components/` |

All values in `src/config/pricing.ts` are placeholders until the workshop's real rates are entered.

## How it works

A design (product, width, depth, height, thickness, finish, joinery) is turned into a list of
panels by the product definition. The 3D view, area, weight, price and cut list are all derived
from that one panel list. The design is stored in the URL, so every link is a shareable design.

## Orders

"Add to order" in the configurator collects designs in the browser; `?order` shows them on one page
with quantities, totals, an optional deadline, and the customer's details. Sending the form stores it
in Netlify Forms (project dashboard → Forms), where email notifications can be switched on.
Each stored item carries a link that opens the design in the internal view.

## Credits

Scale figures: Microsoft Rocketbox avatars "Male_Adult_01" and "Female_Adult_01", MIT licence (see `public/figure/LICENSE.md`).
