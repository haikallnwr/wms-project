<!-- ![erd](.github/ERD%20-%20Event%20Ticketing%20System.png) -->

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:5000](http://localhost:5000) with your browser to see the result.

## API Documentation
First, setup ur environtment, copy file `.env.example` to `.env`. And then u can run this script to generate client-prisma and push into db (make sure u have been set db_name in ur database)

```bash
npx prisma generate && npx prisma db push
```

After that u can run this command for seeding sample data
```bash
npx prisma db seed
```

If u have been seed data u can run API for development with this command
```bash
npm run dev:api
```

If u want connect to socket.io about feature reorder-notification, u can connect like example code below
```js
socket.on(
    'reorder-notification',
    (data) => {

        console.log(data)
    }
)
```

Model of response reorder-point socket
```ts
type response = {
    item_name: string
    warehouse: string
    reorder_point: number
    need_order: boolean
}
```

Collection API, u can read this **[file](.github/wms-collection-api.json)** for get information path url and fully model to request API on Postman
> Note: Read properly .env.example because that important to set database and for datetime use format ISO-8601 like 2026-01-10T04:34:21Z"