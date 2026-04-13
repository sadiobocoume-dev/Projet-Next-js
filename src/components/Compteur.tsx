"use client"

import { useState } from 'react'

export default function Compteur() {
    const [compte, setCompte] = useState(0)

    return (
        <div>
            <p>{compte}</p>
            <button onClick={() => setCompte(compte + 1)}>+1</button>
        </div>
    )
}





