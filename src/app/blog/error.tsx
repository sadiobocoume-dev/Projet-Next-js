"use client";// obligatoire pour error.tsx
export default function Error({ error }: { error: Error }) {
    return (
        <div>
            <h2> Une erreur est survenue</h2>
            <p>{error.message}</p>
        </div>
    )
}