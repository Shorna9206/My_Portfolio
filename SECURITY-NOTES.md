# Security and release notes

- Never commit `.env`, Firebase service-account JSON files, private keys, or production credentials.
- Configure backend secrets through the hosting provider's environment-variable settings.
- Configure only Firebase Web App public configuration values in frontend environment variables.
- If a Firebase service-account private key was ever committed to Git history or shared in an archive, revoke/delete that key in Google Cloud IAM and generate a replacement. History rewriting alone does not invalidate an exposed key.
- The admin API verifies Firebase ID tokens and requires the `admin: true` custom claim for content changes, draft storage, media signatures, and message management.
- Draft content is stored separately from published content and is not returned by the public portfolio endpoint.
