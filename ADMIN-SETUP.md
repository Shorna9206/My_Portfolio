# Admin Setup

1. Configure Firebase Web App variables in `frontend/admin/.env`.
2. Configure the Firebase Admin service-account JSON and Cloudinary secrets in `backend/.env`.
3. Start the backend and admin apps from the monorepo root.
4. Create the first Firebase Authentication user, then run:

```bash
npm run set-admin -- admin@example.com
```

5. Sign out and sign in again. The account must carry the Firebase custom claim `admin: true`.

Admin content is published to Firestore document `portfolioContent/main`. Visitor enquiries are stored in `contactMessages` and can be managed from the Messages area. Never expose the service-account private key or Cloudinary API secret in frontend environment variables.


## Visual editing, drafts and image galleries

The admin content studio now provides a visual editor for every portfolio data section. Object fields can be edited or removed, arrays support adding and deleting items, and nested arrays/objects (including project image galleries) can be managed without manually writing JSON. The JSON mode remains available for advanced edits.

Use **Save draft** to store private, unpublished changes in Firestore. Use **Publish changes** only when the content is ready for the public site. The public portfolio endpoint serves published content only; the private draft endpoint requires the Firebase `admin: true` custom claim.

For projects, add multiple image URLs to the `images` array. The first image is used as the project-card cover and all images are displayed in the project detail gallery. Publications can also have an `images` array. Upload images one at a time through the Cloudinary uploader, then paste each secure URL into the appropriate image field or gallery array.

Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in the backend hosting environment. Do not put these secrets in frontend variables.
