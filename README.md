# Arosa Demo

## Live Demo

https://arosa-demo-zdty.vercel.app

Arabic furniture marketplace demo: a React front end and an Express API served from one Node process. Data lives in an in-memory PGlite database, seeded on start, so the whole demo runs with no external services.

**Project page:** https://ziadtaham.github.io/arosa-demo/

## Stack
Node.js (ESM), Express, React, PGlite (in-memory Postgres), Drizzle ORM.

## Run locally
```
npm install
npm start
```
`npm start` assembles the front end (`assemble.mjs`) and starts the server (`server.mjs`).
