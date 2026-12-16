# Referral Hub

This repo contains a simple referral hub site and an X posting workflow that posts every 3 days.

## X posting every 3 days

The workflow in [.github/workflows/x-post.yml](.github/workflows/x-post.yml) runs every day at 08:00 UTC. On every third day it posts one referral code/link pair to X, moving to the next referral in the list each time, so consecutive posts never repeat the same link. On the other days it exits without posting.

To change the interval, edit `POST_EVERY_DAYS` in [scripts/post-to-x.js](scripts/post-to-x.js). To post right away, run the workflow manually from the Actions tab and tick **Post now**.

### Required GitHub secrets

Add these secrets in your GitHub repository settings:

- `X_API_KEY`
- `X_API_SECRET`
- `X_ACCESS_TOKEN`
- `X_ACCESS_TOKEN_SECRET`

### Local dry run

Run:

```bash
npm install
npm run post:x
```

If credentials are not set, the script will print the post content instead of publishing it.
