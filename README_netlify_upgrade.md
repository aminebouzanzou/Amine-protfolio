
# Guide: Upgrading for Netlify Production Deployment

This guide provides the necessary steps to transition your preview-friendly site into a production-ready application deployed on Netlify, replacing the preview admin with Netlify Identity and Netlify CMS, and swapping client-side redirects for serverless functions.

## Step 1: Deploy Your Site to Netlify

1.  **Export Your Project:** Export the generated code as a static project.
2.  **Push to GitHub:** Create a new repository on GitHub and push your exported project code to it.
3.  **Connect to Netlify:**
    - Log in to your Netlify account and select "Add new site" -> "Import an existing project".
    - Choose GitHub and authorize access to your new repository.
    - Configure the build settings. If you're using a standard React setup (like with Vite), your settings will be:
        - **Build command:** `npm run build` or `vite build`
        - **Publish directory:** `dist` or `build`
    - Click "Deploy site".

## Step 2: Set Up Netlify Identity & Git Gateway

Netlify Identity will manage user authentication for your CMS. Git Gateway allows Netlify CMS to write directly to your GitHub repository.

1.  **Enable Identity:** In your Netlify site dashboard, go to **Site settings > Identity** and click **Enable Identity**.
2.  **Configure Registration:** Under **Registration preferences**, you can set it to "Invite only" for security.
3.  **Enable Git Gateway:** Go to **Site settings > Identity > Services** and click **Enable Git Gateway**. This allows Netlify CMS to interact with your GitHub repository on behalf of users.
4.  **Add Netlify Identity Widget:** In your `index.html` file, uncomment or add the Netlify Identity widget script tag inside the `<head>` section:
    ```html
    <!-- In index.html -->
    <script type="text/javascript" src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
    ```

## Step 3: Configure Netlify CMS

Netlify CMS is an open-source content management system that gives you a friendly UI for editing content.

1.  **Create Admin Folder:** Inside your `public` (or root static assets) folder, create a new folder named `admin`.
2.  **Create `config.yml`:** Inside the `admin` folder, create a file named `config.yml`. This is the main configuration file for Netlify CMS. Paste the following configuration:

    ```yaml
    # In public/admin/config.yml

    backend:
      name: git-gateway
      branch: main # Or master, depending on your default branch

    media_folder: "public/assets/uploads" # Where media files will be stored
    public_folder: "/assets/uploads" # The public-facing path to media files

    collections:
      - name: "settings"
        label: "Site Settings"
        files:
          - name: "theme"
            label: "Theme & Text"
            file: "src/data/theme.json" # Store theme settings here
            fields:
              - { label: "Hero Title", name: "heroTitle", widget: "string" }
              - { label: "Hero Subtitle", name: "heroSubtitle", widget: "string" }
              - { label: "About Text", name: "aboutText", widget: "markdown" }
              - { label: "Contact Email", name: "contactEmail", widget: "string" }
              - { label: "Accent Color", name: "accentColor", widget: "color" }
              - { label: "Particles Effect", name: "particles", widget: "boolean", default: true }
              - { label: "Hero Object", name: "heroObject", widget: "boolean", default: true }
      
      - name: "links"
        label: "Links"
        folder: "src/data/links" # Store each link as a separate file
        create: true
        slug: "{{slug}}"
        fields:
          - { label: "Title", name: "title", widget: "string" }
          - { label: "Subtitle", name: "subtitle", widget: "string" }
          - { label: "URL", name: "url", widget: "string" }
          - { label: "Slug (for /r/slug redirects)", name: "slug", widget: "string" }
          - { label: "Section", name: "section", widget: "string" }
          - { label: "Order", name: "order", widget: "number" }
          - { label: "Visible", name: "visible", widget: "boolean", default: true }
          - { label: "Open in New Tab", name: "open_in_new_tab", widget: "boolean", default: true }
          - { label: "Featured on Homepage", name: "isFeatured", widget: "boolean", default: false }
          - { label: "Logo", name: "logo", widget: "image" }
    ```

3.  **Create `index.html` for CMS:** Inside the `admin` folder, create an `index.html` file to load the CMS.

    ```html
    <!-- In public/admin/index.html -->
    <!doctype html>
    <html>
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Content Manager</title>
      <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
    </head>
    <body>
      <script src="https://unpkg.com/netlify-cms@^2.0.0/dist/netlify-cms.js"></script>
    </body>
    </html>
    ```
4.  **Remove Preview Admin:** Delete or disable the `AdminPage.tsx` component and the `/admin` route from your React app's router. The real admin panel will now be at `yoursite.com/admin/`.

## Step 4: Set Up Serverless Redirects

Replace the client-side `/r/:slug` redirect with a robust Netlify Function.

1.  **Create Netlify Functions Folder:** Create a folder named `netlify/functions` in your project's root.
2.  **Create Redirect Function:** Inside `netlify/functions`, create a file named `redirect.js`.

    ```javascript
    // In netlify/functions/redirect.js
    
    // NOTE: In a real app, you would fetch this link data from a database or a flat-file source.
    // For this example, we'll assume you have a way to get your links data.
    // You might read from the JSON/Markdown files you configured for Netlify CMS.
    const links = {
      "anime-world": "https://example.com/kdp/anime-world-characters",
      "pixel-garden": "https://example.com/pixel/garden"
      // Add other slugs here...
    };

    exports.handler = async function(event, context) {
      const slug = event.path.split("/r/")[1];

      if (links[slug]) {
        return {
          statusCode: 302,
          headers: {
            Location: links[slug],
          },
        };
      }

      return {
        statusCode: 404,
        body: 'Link not found.',
      };
    };
    ```

3.  **Configure Netlify TOML:** In the root of your project, create a `netlify.toml` file to tell Netlify where your functions are.

    ```toml
    # In netlify.toml
    [build]
      functions = "netlify/functions"
      publish = "dist" # Or "build"
    
    [[redirects]]
      from = "/r/*"
      to = "/.netlify/functions/redirect"
      status = 200
    ```
This `redirects` rule tells Netlify to proxy all requests from `/r/...` to your `redirect` serverless function.

## Final Steps

1.  **Commit and Push:** Commit all your new files (`netlify.toml`, `admin/config.yml`, `netlify/functions/redirect.js`, etc.) to your GitHub repository.
2.  **Redeploy:** Netlify will automatically detect the push and redeploy your site with the new configurations.
3.  **Invite Yourself:** Go to the **Identity** tab in your Netlify dashboard and invite yourself as a user. Accept the invitation from your email.
4.  **Log In:** Go to `https://yoursitename.netlify.app/admin/` and log in. You can now manage your site's content through Netlify CMS!
