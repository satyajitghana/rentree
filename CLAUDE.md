# Rentree

Farm-to-consumer marketplace. Consumers rent plots/trees, track growth, get organic produce delivered.

## Design Context

### Brand: Honest, warm, grounded
Like a farmer's handshake. Quiet confidence — the product speaks for itself. Calm & grounded first, trust & transparency second. No urgency tactics, no corporate coldness, no animation for animation's sake.

### References: Rivian / Patagonia
Premium earthy. Nature-forward, purpose-driven, considered design. Photography does the heavy lifting; UI stays quiet.

### Anti-references
- Generic e-commerce (cluttered, transactional)
- Overly corporate (stock photos, blue gradients)
- Over-animated (particles, parallax overload)

### Design Principles
1. **Let the farm breathe** — photography and whitespace over decoration
2. **Slow is a feature** — honor the pace of nature, no urgency patterns
3. **Earn every pixel** — nothing decorative without purpose
4. **Trust through transparency** — real data, real photos, real timelines
5. **Craft in the quiet parts** — subtle polish over flashy features

### Palette & Type
- Earthy green (oklch hue 150), amber/teal accents, light + dark modes
- Fraunces (serif display) + Geist (sans body)
- Full design context: `.impeccable.md`

## Tech
- Next.js 16, React 19, TypeScript, Tailwind v4, shadcn/ui (radix-nova)
- Animation: `motion/react` (not framer-motion)
- Icons: lucide-react (UI), react-icons Phosphor filled (branding)
- Images: `<img>` with Unsplash URLs
- Package manager: pnpm only
- DB: Supabase PostgreSQL + Drizzle ORM
- Auth: dummy localStorage (real auth deferred)
