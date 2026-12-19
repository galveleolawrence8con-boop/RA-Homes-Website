# RA Home launch requirements

## Client content and assets

- The homepage uses the supplied seating photo. The materials section identifies the decorative brand textures as illustrative. See [showroom photo requirements](showroom-redesign.md) for original service, product, workshop and project photography.
- Supply original matched photographs and written publication approval before adding the before-and-after visual comparison. Services, Catalog and Projects use client-supplied photography from the RA Home Canva contact sheet and design template. The catalog uses fabric and upholstery details while category-specific product photos are pending. The Projects page shows types of work alongside furniture photos from the client’s collection.
- The Contact page uses the Google Maps listing for the workshop at Lot 18 and shows the hours from the company profile, Monday–Friday from 8 am to 5 pm, with Saturday and Sunday closed. The owner confirmed Saturday is closed. The Google Business Profile lists Saturday hours and still needs correction by its manager.
- The quotation dialog opens the supplied Facebook page and lets customers edit and copy a draft message. Add a direct Messenger shortcut only once the destination conversation can be verified. The business email remains available. The owner directed us to keep the business phone number off the website.
- Confirm separate consent, storage, and retention terms before offering photo uploads. Customers can share project photos directly through approved contact channels.
- Approve the public privacy notice for the website and its third-party contact and map services. Retained inquiry API records still need the agreed access, retention and backup procedures.

## Hosting and inquiry operations

- Build the frontend with `npx vite build` and serve only `client/dist` over HTTPS. Forward same-origin `/api` requests to Express and keep its listener private.
- Confirm whether any client-approved integration still uses the retained inquiry API before deciding its deployment exposure. Keep existing records in private storage. If the API is needed, configure `INQUIRY_DATA_DIR` with restricted permissions and verify proxy trust, body limits, rate limits, and recovery in the hosting environment.
- Verify Facebook and the embedded workshop map from the deployed website. Serve the site over HTTPS so customers can use the clipboard button.
- Set `RA_HOME_PUBLIC_URL` to the verified public HTTPS homepage before running the production build. Vite then writes `client/dist/sitemap.xml`. The sitemap lists the homepage because the customer views use hash routes. Old `#quote` links open the dialog and `#success` opens Contact. [Google Search guidance on fragment URLs](https://developers.google.com/search/docs/crawling-indexing/url-structure)
