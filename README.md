# Yohaku Personal Home

A non-static React/Vite implementation of a Yohaku-inspired personal homepage.

## Edit content

Update `src/profile.ts`:

- `person`: name, avatar text, intro, bio, status
- `socials`: social media links
- `sites`: personal websites
- `projects`: project cards and tags
- `now`: quote and current notes

## Commands

```bash
pnpm install
pnpm build
pnpm dev
```

## Deploy shape

This can be deployed as a normal Vite app behind 1Panel/OpenResty:

```bash
pnpm install --prod=false
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
```

For production, prefer running with PM2 or containerizing it, then reverse-proxy the local port from the desired domain.
