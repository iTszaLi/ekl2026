# Exhibition project references (case studies)

Verified exhibition projects live in `src/lib/exhibition-projects.ts`, in the `EXHIBITION_PROJECTS` array.

**The array is empty at first.** While it is empty, the site has no `/exhibition-projects/…` pages, no sitemap entries and no hub section, so nothing changes for visitors.

## The rule

Add a project only when **both** of these are true:

1. ENVOD holds proof that it did the work. That means at least one of:
   - a job file
   - an invoice
   - a bill of lading or airway bill
   - a customs declaration
   - an ATA Carnet record
   - a confirmation from the organiser or the client
   - ENVOD's own photographs
2. The owner has approved publication.

Never add a placeholder, a sample or a "typical" project. Name a client only with written permission (`clientNamePermission: true`). Otherwise describe them, for example "a European pavilion contractor".

Say exactly what ENVOD did, for example "freight forwarder for one exhibitor". Never say "official logistics partner" unless an appointment letter exists.

## What the build checks

`assertValidExhibitionProjects` runs when the module loads. If a project fails, the build and the tests stop. It fails when:

- English or Arabic text is missing, isn't Arabic script in the Arabic field, or looks like a placeholder (lorem, sample, example, TBD, `{{…}}`)
- the summary is shorter than 50 or longer than 160 characters
- the event year is in the future, or a link isn't `https://`
- a client is named without permission, or a testimonial is used without `permissionConfirmed: true`
- an image isn't a `/images/…` file with its width, height and alt text
- the evidence types, the internal job reference, `approvedBy` or `approvedOn` are missing, or `approvedOn` is in the future
- two projects share a slug

The internal job reference is **never** shown on the page or in the structured data. The page lists only the kinds of evidence and the approval date.

## Adding a project

1. Copy the facts from the job file into a new object in `EXHIBITION_PROJECTS`. The fields are documented on the `ExhibitionProject` type.
2. Put photos in `public/images/exhibition-projects/<slug>/`. They must be ENVOD's own photos, with the client's permission if the stand or brand can be seen. Set each photo's real `width` and `height`.
3. Run `pnpm run test` and `pnpm run build`.

That adds:

- `/exhibition-projects/<slug>` and `/ar/exhibition-projects/<slug>`, with canonical, hreflang, Article and BreadcrumbList structured data. There is no Event or Review schema.
- Sitemap entries for both pages.
- A card in the "Verified project references" section of `/exhibition-event-logistics-saudi-arabia`, grouped by region.

After the change goes live, run URL Inspection → Request indexing in Search Console for both URLs.
