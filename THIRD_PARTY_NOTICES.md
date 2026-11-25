# Third-party design and component credits

This portfolio retains its existing Next.js, React, Tailwind CSS, Motion and Lucide stack. Selected source components are adapted to the portfolio's colors, typography, accessibility and reduced-motion behavior; no full demo application is bundled.

## Adapted source components

- `src/components/ui/bento-grid.tsx`: Magic UI BentoGrid, Copyright (c) Magic UI, MIT. Source: https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/bento-grid.tsx
- `src/components/ui/badge.tsx`: shadcn/ui Badge, Copyright (c) 2023 shadcn, MIT. Simplified to a semantic span without polymorphism or a new runtime dependency. Source: https://github.com/shadcn-ui/ui
- `src/components/ui/spotlight.tsx`: Motion Primitives Spotlight, MIT. Added reduced-motion and pointer capability handling; removed mutation of parent styles. Source: https://github.com/ibelick/motion-primitives/blob/main/components/core/spotlight.tsx

Full upstream license notices are retained in `licenses/`.

## Design references, no copied source

- Magic UI Portfolio: https://github.com/magicuidesign/portfolio — concise career and project organization. The template and its dependency versions are not imported.
- React Bits: https://github.com/DavidHDev/react-bits — reviewed for interaction ideas. No React Bits source is included or redistributed. Its MIT + Commons Clause terms differ from plain MIT.

Custom layout, editorial content, career summaries and case-study components are specific to this portfolio. Existing factual data and media ownership notices are preserved.
