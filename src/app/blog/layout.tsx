// Tu peux avoir un layout specifique a une section. Par exemple, toutes les pages
// /blog/* pour avoir avoir un sidebar
// Ta mission : cree un layout.tsx ds src/app/bloc qui ajoute un petit texte
//"Section blog " au dessus de toute les  pages blog.

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <p>Section Blog</p>
            {children}
        </div>
    )
}