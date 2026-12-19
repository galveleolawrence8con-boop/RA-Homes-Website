# RA Home launch requirements

## Client content and assets

- The homepage hero uses the supplied seating photo. Approve authentic workshop and catalog photography to replace the remaining illustrative interiors and fabric textures.
- Supply approved project photos, captions and permission to publish. The Projects page currently describes the types of work RA Home takes on.
- Confirm the workshop address, map pin, Facebook page and ownership, service areas, company history, catalog offerings and service terms before publication. The current details come from the supplied material. Facebook page ownership still needs confirmation.
- The business email is approved in the redesign brief. Confirm the public business telephone number before adding a call link. The available third-party listing is unclaimed and the supplied reference does not confirm its number.
- Confirm separate consent, storage, and retention terms before offering photo uploads. Customers can share project photos directly through approved contact channels.
- Approve the inquiry consent wording and public privacy notice, including who receives inquiries, permitted uses, retention and a contact for privacy requests.

## Hosting and inquiry operations

- Build the frontend with `npx vite build` and serve only `client/dist` over HTTPS. Forward same-origin `/api` requests to Express and keep its listener private.
- Assign someone at RA Home to review incoming inquiries before enabling the form. Provision a private persistent directory with restricted permissions and configure `INQUIRY_DATA_DIR`. Apply the approved retention and backup procedures to its inquiry records.
- Verify proxy trust, body limits, rate limits and private storage in the actual hosting environment. Use shared rate-limit stores and a storage design suited to concurrent writers before running multiple backend instances.
- Verify the quote form through the public URL, including receipt, staff access and recovery after a restart. Until storage is configured, customers can use the supplied Facebook contact link.
