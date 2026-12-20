# Shree Balaji Gold Covering

A storefront for authentic Impon and Panchaloha jewels with Google sign-in and Razorpay test checkout.

## Google sign-in

Replace the public web app values in `firebase-config.js` with the Firebase project config. Enable Google under Firebase Authentication providers and add the Vercel domain to Authorized domains.

## Razorpay test checkout

Set `RAZORPAY_KEY_ID` to a Razorpay test key ID beginning with `rzp_test_` and `RAZORPAY_KEY_SECRET` to its matching private test secret in the Vercel project environment. The secret is used only by the serverless API routes in `api/`. Redeploy after setting the variables. No live key is accepted by the order endpoint.

## Product photography

Product card photos are served from Unsplash. Sources: [Indian jewelry necklace](https://unsplash.com/photos/a-close-up-of-a-necklace-on-a-table-AQbXGPZr2Zk), [gold bracelets](https://unsplash.com/photos/a-close-up-of-a-stack-of-gold-and-diamond-bracelets-hVqL2OpIISg), [Indian jewelry look](https://unsplash.com/photos/woman-in-traditional-indian-clothing-and-jewelry-Fbq8jimSxGE), and [gold ring](https://unsplash.com/photos/a-close-up-of-a-gold-ring-on-a-white-surface-SmnqtLFnNnw).

