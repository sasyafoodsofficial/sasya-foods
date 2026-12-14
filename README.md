# SASYA Foods — Premium WhatsApp Cart Website

## Included
- Premium dark forest green, midnight navy and bright yellow brand palette
- SASYA product pack images extracted from the supplied 7-page catalogue PDF (pages 2–5)
- Full 43-product catalogue with the prices supplied in the conversation
- Search and category filters
- Pack size selector (100g, 200g, 500g, 1kg) on each product
- Multi-product shopping cart with quantity steppers, remove controls and live totals
- WhatsApp checkout that opens a prefilled order message to +91 87905 00278
- Responsive mobile cart bar and slide-out cart drawer

## WhatsApp checkout
The order button uses the direct number link `https://wa.me/918790500278?text=...` so the cart contents can be prefilled in the message. The supplied SASYA short chat link is used for general contact links: https://wa.me/message/ZLUVB4WNRL6A1

## Product imagery
The PDF contains product pack photos for 15 products across pages 2–5. Those exact images are used for matching products. For catalogue products without a product photo in the PDF, the site uses a branded SASYA placeholder tile rather than incorrectly showing another product's packaging.

## Run locally
Open `index.html` in Chrome. Internet is needed for Google Fonts and WhatsApp checkout. The catalogue and cart work locally in the browser.

## Before publishing
Confirm all product names and prices, delivery terms, stock availability and any product claims. Product prices follow the 43-item list supplied in the conversation; the PDF contains photos for a subset and a separate price table on pages 6–7.


## Visual refinement
- Updated to a more traditional luxury typography pairing: Bodoni Moda (bold editorial display) and Montserrat (clear, confident interface text).
- Increased product price size, weight and contrast inside a highlighted price strip.
- Redesigned the shopping section with stronger hierarchy, richer surface contrast and more prominent filters.
- Redesigned the three ordering steps as dark forest-green feature cards with yellow numbered markers.
- Fixed a JavaScript startup issue caused by a missing clear-filters element, which could stop the product grid from rendering.


## Animation and background polish
- Added a layered warm-ivory category-section background with subtle yellow and forest-green radial lighting.
- Added a restrained botanical motif and slow ornamental ring movement.
- Category cards now have richer green overlays, image zoom, lift-on-hover and animated arrow details.
- Added staggered category/product card entrance motion and scroll-triggered section reveals.
- Added subtle hero seal and benefit-icon motion.
- Respects `prefers-reduced-motion` for accessibility and keeps animations lightweight.


## Brand logo
The supplied SASYA Instagram profile logo has been cropped into a circular transparent PNG and added to the header navigation and footer.

The header and footer now use the horizontal SASYA wordmark cropped from the supplied brand banner, with its dark background made transparent.


## Final logo update
The navigation and footer use a newly designed transparent SASYA wordmark with forest-green serif lettering, botanical leaf detail and yellow accents. The logo is stored at `assets/sasya-logo.png`.


## Product detail pages (added)
- Click a product name or the “View product details” link on the shop grid to open its own page.
- Product pages use `product.html?id=PRODUCT_ID` and share a reusable layout for all products.
- Each page includes product overview, suggested uses, general benefits, qualitative nutrient highlights (no quantities), and a horizontally scrollable similar-products section.
- Nutrient highlights are general ingredient information and are not presented as lab-tested product values.
- Product pack prices are read from `products.js`; the WhatsApp order button creates a prefilled enquiry.


## Product navigation fix
- The full product card, including the product image and whitespace, opens the matching product detail page.
- Product title and View product details links continue to work.
- Pack-size selectors and Add buttons retain their shopping-cart behaviour.
- Product cards support keyboard activation with Enter or Space.
