# SugarRush Sweets

<p align="center">
  <img src="docs/showcase/banner.svg" alt="SugarRush Sweets. A sweets storefront prototype." width="100%">
</p>

<p align="center">
  <strong>A colourful storefront demo with a searchable catalogue, a slide-out basket and a checkout preview.</strong><br>
  React · TypeScript · Vite
</p>

<p align="center"><a href="#store-tour">Store tour</a> · <a href="#run-locally">Run locally</a> · <a href="#project-files">Project files</a></p>

[![SugarRush storefront landing page with a pink and lilac gradient](docs/showcase/01-home.webp)](docs/showcase/01-home.webp)

## Store tour

The home screen takes you into a catalogue of chocolates, gummies, candies, desserts and snacks. Search for a treat or narrow the grid with the category chips; the product cards keep the price and add-to-basket button visible.

### The basket stays beside the shop

Add a few products and open the slide-out basket. You can change quantities, remove individual items or clear the basket, with the subtotal shown above the checkout button. The checkout is a demo screen; no live payments are connected.

[![Shopping basket over the product catalogue, with quantity buttons and subtotal](docs/showcase/02-basket.webp)](docs/showcase/02-basket.webp)

| About the shop | Contact |
| :---: | :---: |
| [![SugarRush brand story and three feature cards](docs/showcase/03-about.webp)](docs/showcase/03-about.webp) | [![Contact form and example storefront details](docs/showcase/04-contact.webp)](docs/showcase/04-contact.webp) |
| The brand story carries the shop's pink, lilac and yellow accents. | A separate enquiry area with sample contact details. |

## Run locally

With Node.js and npm installed, run:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run `npm run build` to create the static production output. Use sample details only when trying the checkout and contact screens.

## Project files

| File | Purpose |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Main storefront and the connection between shopping screens. |
| [`ProductsSection.tsx`](src/components/ProductsSection.tsx) | Catalogue, search and category filters. |
| [`ShoppingCartSheet.tsx`](src/components/ShoppingCartSheet.tsx) | Slide-out basket, quantities and subtotal. |
| [`CheckoutPage.tsx`](src/components/CheckoutPage.tsx) | Demo checkout. |
| [`docs/showcase/`](docs/showcase/) | Banner and screenshots used on this page. |

## Licence

No repository-wide licence is provided. Separately attributed components retain their existing terms; see [attributions](src/Attributions.md).
