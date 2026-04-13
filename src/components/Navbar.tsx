import Link from "next/link"

export default function Navbar() {
    return (
        <nav>
            {
                <ul>
                    <li>
                        <Link href="/">Accueil</Link>
                    </li>
                    <li>
                        <Link href="/blog">Blog</Link>
                    </li>
                    <li>
                        <Link href="/about">About</Link>
                    </li>

                </ul>
            }
        </nav>
    )
}