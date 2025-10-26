
# Amine — Void Studio Portfolio Hub

This is a single-page portfolio and redirect hub for Amine, designed with a dark void-blue night-sky aesthetic and subtle neon accents. It is built to be "preview-friendly," meaning it runs entirely client-side for demonstration in environments like Google AI Studio, using `localStorage` for data persistence.

The project is fully exportable as static assets for deployment on platforms like Netlify.

## Features

- **Single-Page Long Scroll:** A smooth, single-page experience with sections for Hero, Featured Works, a Links Grid, About, and Contact.
- **Dark Void Aesthetic:** A beautiful dark theme with a subtle particle background and neon highlights.
- **Responsive & Accessible:** Mobile-first design that works across all devices, with a focus on accessibility.
- **Hidden Admin Panel:** A client-side admin UI at the `/admin` route (via hash routing `/#/admin` in preview) for managing all site content.
- **Client-Side Persistence:** In preview mode, all content changes are saved to your browser's `localStorage`. You can import and export your site's content as a single JSON file.
- **Exportable for Production:** The entire project is built with standard web technologies (React, TypeScript, Tailwind CSS) and can be exported as a static site.

## Preview Mode Admin Access

To access the admin panel in the preview environment, navigate to `/#/admin`.

- **Default Password:** `amine-preview`

**Important Security Note:** This preview password is for local development and preview convenience ONLY. It provides no real security. Before deploying this site to a live production server, you **MUST** replace this simple password system with a proper authentication service like Netlify Identity.

Please see `README_netlify_upgrade.md` for detailed instructions on how to secure your site for production.

## Content Management (Preview Mode)

In the admin panel, you can:
- **Edit Theme & Text:** Change the hero title, about text, accent colors, fonts, and toggle decorative effects.
- **Manage Links:** Add, edit, delete, and reorder all links in the grid.
- **Upload Images:** "Upload" images for link logos. In preview, this converts the image to a base64 string and stores it within the content JSON.
- **Import/Export:** Download all your site's content as a `amine-void-content.json` file. You can later upload this file to restore your content. This is the primary way to "back up" your work from the preview environment.

After making changes in the admin panel, be sure to click the **"Save Changes"** button to persist them to `localStorage`.
