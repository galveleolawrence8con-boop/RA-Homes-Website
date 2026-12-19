# RA Home launch requirements

## Client content and assets

- The homepage uses the supplied seating photo. The materials section identifies the decorative brand textures as illustrative. See [showroom photo requirements](showroom-redesign.md) for original service, product, workshop and project photography.
- Supply original matched photographs and written publication approval before adding the before-and-after visual comparison. Services, Catalog and Projects use client-supplied photography from the RA Home Canva contact sheet and design template. The catalog uses fabric and upholstery details while category-specific product photos are pending. The Projects page shows types of work alongside furniture photos from the client’s collection.
- Confirm the workshop address, map pin, Facebook page and ownership, service areas, company history, catalog offerings and service terms before publication. The current details come from the supplied material. Facebook page ownership still needs confirmation.
- Facebook is the primary direct inquiry channel. The buttons link to the supplied Facebook page. The business email and formal quotation form provide alternatives. The company materials include a business number and the owner directed us to keep it off the site.
- Confirm separate consent, storage, and retention terms before offering photo uploads. Customers can share project photos directly through approved contact channels.
- Approve the inquiry consent wording and public privacy notice, including who receives inquiries, permitted uses, retention and a contact for privacy requests.

## Hosting and inquiry operations

- Build the frontend with `npx vite build` and serve only `client/dist` over HTTPS. Forward same-origin `/api` requests to Express and keep its listener private.
- Assign someone at RA Home to review incoming inquiries before enabling the form. Provision a private persistent directory with restricted permissions and configure `INQUIRY_DATA_DIR`. Apply the approved retention and backup procedures to its inquiry records.
- Verify proxy trust, body limits, rate limits and private storage in the actual hosting environment. Use shared rate-limit stores and a storage design suited to concurrent writers before running multiple backend instances.
- Verify the quote form through the public URL, including receipt, staff access and recovery after a restart. Until storage is configured, customers can use the supplied Facebook contact link.
