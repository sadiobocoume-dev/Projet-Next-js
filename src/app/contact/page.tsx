// une serveur action est une fonction qui tourne  sur le serveur et qu'on peut appeller
// directement depuis un formulaire- sans creer d'API rest

// la syntaxe: une action marquee "use server" en haut
/*async function monAction(formData: FormData) {
    "use server";
    const nom = formData.get("nom")
    console.log(nom); 
} */

// Exercice 1 - Ton premier formulaire
// Ta mission: cree src/app/contact/page.tsx avec un formulaire qui a :
// un champ nom
// un champ message
// un bouton submit

// et une serveur action qui affiche les valeurs dans le terminal
// console.log
import { envoyerMessage } from "./actions"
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
    )
}
