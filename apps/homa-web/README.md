# Next.js template

This is a Next.js template with shadcn/ui.

## Caching and prefetching

Cache Components prerenders static content such as the home page. Partial Prefetching lets Next.js prefetch the static shell of linked routes.

Use `'use cache'` in a server function or component when its data can be shared across requests. Read request-specific data such as cookies inside a `<Suspense>` boundary so it can stream at request time. [Next.js caching guide](https://nextjs.org/docs/app/getting-started/caching)

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
