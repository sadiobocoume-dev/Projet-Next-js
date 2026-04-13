# Cours Next.js — Les Bases

## C'est quoi Next.js ?

Next.js est un **framework React** qui transforme ton app React en une vraie application web production-ready.

### Le problème que ca resout

Avec React seul :
```
Navigateur → telechargement du JS → React construit la page → l'utilisateur voit quelque chose
```
La page est vide jusqu'a ce que tout le JS soit charge. Lent. Mauvais pour le SEO.

Avec Next.js :
```
Serveur → construit la page HTML complete → envoie au navigateur → l'utilisateur voit quelque chose IMMEDIATEMENT
```

### Ce que ca t'apporte

| Probleme React seul | Solution Next.js |
|---|---|
| Routing manuel (react-router) | Routing automatique par fichiers |
| Lent au premier chargement | Server-Side Rendering (SSR) |
| Invisible pour Google | SEO natif |
| Pas de backend | API Routes integrees |
| Config webpack complexe | Zero config |

### Positionnement

```
React       →  librairie UI (composants)
Next.js     →  framework complet (routing + serveur + perf + deploy)
```

---

## Module 1 — File-based Routing

### Concept

Next.js cree les routes automatiquement selon la structure des dossiers dans `app/`.

**Regle :** un dossier = une route, un fichier `page.tsx` = la page visible.

```
app/
├── page.tsx          →   /
├── about/
│   └── page.tsx      →   /about
└── blog/
    └── page.tsx      →   /blog
```

### Route statique

```tsx
// src/app/about/page.tsx
export default function AboutPage() {
  return <h1>A propos</h1>;
}
```

### Route dynamique `[id]`

Les crochets `[id]` capturent un segment variable de l'URL :

```
app/blog/[id]/page.tsx   →   /blog/1
                         →   /blog/2
                         →   /blog/mon-article
```

Next.js te passe la valeur via `params` :

```tsx
// src/app/blog/[id]/page.tsx
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>Article numero : {id}</h1>;
}
```

### Lien entre l'URL et le code

```
URL visitee        →    localhost:3000/blog/42
Dossier            →    app/blog/[id]/page.tsx
Valeur capturee    →    id = "42"
```

---

## Module 2 — Layouts & Composants

### Concept

Un `layout.tsx` entoure toutes les pages de son dossier. Il persiste entre les navigations — il ne se recharge pas.

```
app/
├── layout.tsx        ←  entoure TOUT le site
├── page.tsx
└── blog/
    ├── layout.tsx    ←  entoure seulement /blog/*
    └── page.tsx
```

Visuellement :
```
┌──────────────────────────┐
│  RootLayout              │
│  ┌────────────────────┐  │
│  │ <Navbar />         │  │
│  ├────────────────────┤  │
│  │   {children}       │  │  ← ta page s'affiche ici
│  ├────────────────────┤  │
│  │ <Footer />         │  │
│  └────────────────────┘  │
└──────────────────────────┘
```

### Layout racine

```tsx
// src/app/layout.tsx
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <nav>
          <ul>
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/about">A propos</Link></li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  );
}
```

### `<Link>` vs `<a>`

```tsx
<a href="/blog">Blog</a>       // rechargement complet de la page
<Link href="/blog">Blog</Link> // navigation instantanee sans rechargement (SPA)
```

### Composant separe

On extrait les elements reutilisables dans des composants :

```tsx
// src/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link href="/">Accueil</Link></li>
        <li><Link href="/blog">Blog</Link></li>
        <li><Link href="/about">A propos</Link></li>
      </ul>
    </nav>
  );
}
```

```tsx
// src/app/layout.tsx
import Navbar from "@/components/Navbar";
// @  est un alias qui pointe vers src/

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
```

### Layout imbrique

```tsx
// src/app/blog/layout.tsx
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p>Section Blog</p>
      {children}
    </div>
  );
}
```

Les layouts s'imbriquent :
```
/blog/1 est rendu ainsi :

RootLayout          (app/layout.tsx)
  └── BlogLayout    (app/blog/layout.tsx)
        └── ArticlePage  (app/blog/[id]/page.tsx)
```

---

## Module 3 — Server vs Client Components

### Concept

```
Server Component        Client Component
──────────────────      ──────────────────
rendu sur le serveur    rendu dans le navigateur
pas d'etat (useState)   etat possible (useState)
pas d'evenements        evenements possibles (onClick...)
"use client" absent     "use client" en haut du fichier
```

**Par defaut, TOUT est Server Component.**

### Pourquoi c'est important

```
Server Component  →  HTML arrive tout fait au navigateur (rapide, SEO)
Client Component  →  JS s'execute dans le navigateur (interactif)
```

Regle : **utilise Server par defaut, Client seulement si tu as besoin d'interactivite.**

### Exemple — Client Component

```tsx
"use client"; // premiere ligne obligatoire

import { useState } from "react";

export default function Compteur() {
  const [compte, setCompte] = useState(0);

  return (
    <div>
      <p>{compte}</p>
      <button onClick={() => setCompte(compte + 1)}>+1</button>
    </div>
  );
}
```

### Bonne architecture

Ne pas mettre `"use client"` sur toute une page. Isoler la partie interactive :

```tsx
// src/app/compteur/page.tsx  →  Server Component
import Compteur from "@/components/Compteur";

export default function CompteurPage() {
  return (
    <div>
      <h1>Mon Compteur</h1>
      <Compteur />   {/* seul ce composant est Client */}
    </div>
  );
}
```

```
CompteurPage  (Server Component)  →  page.tsx
  └── Compteur  (Client Component)  →  components/Compteur.tsx
```

---

## Module 4 — Fetch de donnees

### Concept

Les Server Components peuvent fetcher des donnees directement — pas besoin de `useEffect`.

```tsx
export default async function Page() {
  const data = await fetch("https://...").then(res => res.json());
  return <h1>{data.title}</h1>;
}
```

### Exemple

```tsx
// src/app/blog/page.tsx
export default async function BlogPage() {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json());

  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {posts.slice(0, 5).map((post: { id: number; title: string }) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  );
}
```

### Fichiers speciaux

```
page.tsx      →  la page
layout.tsx    →  le layout
loading.tsx   →  affiche pendant le chargement
error.tsx     →  affiche en cas d'erreur
```

### loading.tsx

```tsx
// src/app/blog/loading.tsx
export default function Loading() {
  return <p>Chargement des articles...</p>;
}
```

### error.tsx

```tsx
// src/app/blog/error.tsx
"use client"; // obligatoire pour error.tsx

export default function Error({ error }: { error: Error }) {
  return (
    <div>
      <h2>Une erreur est survenue</h2>
      <p>{error.message}</p>
    </div>
  );
}
```

---

## Module 5 — Server Actions & Formulaires

### Concept

Une **Server Action** est une fonction qui tourne sur le serveur, appelee directement depuis un formulaire — sans creer d'API REST.

```
Ancienne facon :
formulaire → POST /api/contact → route handler → traitement

Avec Server Actions :
formulaire → Server Action → traitement  (direct, pas d'API)
```

### Syntaxe

La directive `"use server"` doit etre en haut d'un fichier dedie :

```ts
// src/app/contact/actions.ts
"use server";

export async function envoyerMessage(formData: FormData) {
  const nom = formData.get("nom");
  const message = formData.get("message");
  console.log("Nouveau message de :", nom);
  console.log("Message :", message);
}
```

### Formulaire

```tsx
// src/app/contact/page.tsx
import { envoyerMessage } from "./actions";

export default function ContactPage() {
  return (
    <main>
      <h1>Contact</h1>
      <form action={envoyerMessage}>
        <input name="nom" />
        <input name="message" />
        <button type="submit">Envoyer</button>
      </form>
    </main>
  );
}
```

### FormData

`FormData` est un objet natif qui contient les valeurs du formulaire.
Le lien entre le champ HTML et `formData.get()` c'est l'attribut `name` :

```tsx
<input name="nom" />      →   formData.get("nom")
<input name="message" />  →   formData.get("message")
```

---

## Module 6 — Metadata & SEO

### Concept

Next.js genere les balises `<title>` et `<meta>` automatiquement a partir d'un objet `metadata` que tu exportes depuis ta page.

### Metadata statique

```tsx
// src/app/blog/page.tsx
export const metadata = {
  title: "Blog",
  description: "Tous les articles du blog",
};
```

Next.js genere dans le `<head>` :
```html
<title>Blog</title>
<meta name="description" content="Tous les articles du blog" />
```

### Metadata dynamique

Pour les routes dynamiques, utilise `generateMetadata` :

```tsx
// src/app/blog/[id]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: `Article ${id}`,
    description: `Contenu de l'article numero ${id}`,
  };
}
```

---

## Recap final

| Module | Concept | Fichiers cles |
|--------|---------|---------------|
| M1 | File-based Routing | `page.tsx`, `[id]/page.tsx` |
| M2 | Layouts & Composants | `layout.tsx`, `components/Navbar.tsx` |
| M3 | Server vs Client | `"use client"`, `useState` |
| M4 | Fetch de donnees | `loading.tsx`, `error.tsx` |
| M5 | Server Actions | `actions.ts`, `"use server"`, `FormData` |
| M6 | Metadata & SEO | `metadata`, `generateMetadata` |

## La suite

- **Authentification** — NextAuth.js
- **Base de donnees** — Prisma + PostgreSQL
- **Deploiement** — Vercel (1 commande)
