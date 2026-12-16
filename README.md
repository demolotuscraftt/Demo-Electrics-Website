# Demo by Lotuscraftt — Electronics Store

Frontend-only demo e-commerce site (HTML + CSS + vanilla JS). No build step, no backend, no payment gateway.
Checkout creates a WhatsApp enquiry to the store owner.

## Files
```
index.html   page shell
style.css    all styling (theme colours at the very bottom)
script.js    products, routing, cart, wishlist, compare, checkout
404.html     fallback page for GitHub Pages
imgs/        product photos
```

## What the site contains
One single page: Home, Categories, New Arrivals, Best Sellers, Deals, All Products (filters + sort + search), Recently Viewed, How it works, Brands, About, FAQ, Contact, Privacy Policy, Terms & Conditions, Shipping & Returns.
Product details, Cart, Wishlist, Compare and Checkout open as pop-up panels on the same page.

## Demo notice
The site shows a "DEMO ONLY" bar, an "Important Note" section (English + Hindi), and reminders in the product panel, cart and checkout. Remove them only when the store is real and its data is verified.

## Run locally
Open `index.html` in a browser.

## Publish on GitHub Pages
1. Create a new repository on GitHub and upload **all files and the `imgs` folder** (keep them at the repo root).
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a minute your site is live at `https://<username>.github.io/<repository>/`.

## Add product photos
Put images in `imgs/` named by product ID (square, about 800×800, .jpg):
`LOT-MOB-001.jpg` (main), `LOT-MOB-001-2.jpg`, `LOT-MOB-001-3.jpg` (gallery).
If a photo is missing, a placeholder illustration is shown. Use only your own or licensed photos.
Product IDs: `LOT-<CODE>-00N` with CODE = MOB, LAP, TAB, TV, AUD, WAT, SPK, CAM, GAM, ACC, HOM, PWR and N = 001 or 002.

## Edit products
Products are the `RAW` list near the top of `script.js` (one line per product).
Owner phone/WhatsApp are `WA` and `PHONE` at the very top of `script.js`.

## Change theme colour
Edit the `THEME COLOURS` block at the bottom of `style.css`. Ready presets (Forest, Navy, Maroon) are in the comments there.

## Notes
All products, prices, specifications and reviews are demo data. No payments are processed; availability and final price are confirmed by the store owner.
Cart, wishlist and compare data stay in the visitor's browser (localStorage).

## Before going commercial
The Privacy Policy, Terms and Shipping & Returns texts are sensible templates written for this demo. They are not legal advice. Have them reviewed, and replace demo products, prices, specifications and reviews with real, verified information.
