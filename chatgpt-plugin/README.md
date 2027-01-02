This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Use as a custom GPT Action

ChatGPT's legacy plugin flow is no longer supported. This project exposes read-only Solana API
operations through a GPT Action schema at `public/openapi.yaml`.

1. Deploy the `chatgpt-plugin` directory as a Next.js app over HTTPS (Vercel is recommended).
2. Configure `HELIUS_API_KEY`, `HYPERSPACE_API_KEY`, and `HELLOMOON_API_KEY` in the deployment
   environment. Generate a long random `GPT_ACTION_API_KEY` (for example, with
   `openssl rand -hex 32`) and set `SELF_URL` to the deployed app URL.
3. Replace the example URL in `public/openapi.yaml` under `servers` with the deployed app URL, then
   redeploy. The schema will be available at `https://<your-app>/openapi.yaml`.
4. In the GPT editor, add an Action using that OpenAPI schema URL and select **API Key** with **Bearer**
   authentication. Use the same `GPT_ACTION_API_KEY` value.

Keep all keys in server environment settings or the GPT Action's authentication configuration; never
put them in the OpenAPI schema or GPT instructions. The Action exposes read-only queries and does not
sign or submit transactions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
