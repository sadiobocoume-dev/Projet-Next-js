export default async function BlogPage() {
    const posts = await fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
    return (
        <main>
            <h1>Blog</h1>
            <ul>
                {posts.slice(0, 5).map((post: { id: number; title: string }) => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </main>
    )
}
export const metadata = {
    title: "Blog",
    description: "Tous les articles du blog"
};