import axios from "axios";
import { useEffect, useState } from "react";


export function Posts() {

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        try {

            axios.get("http://localhost:3000/posts")
                .then(res => {
                    if (res) {
                        setPosts(res.data.posts)
                    }

                })


        } catch (error) {
            console.log('error fetch failed.');
            throw error

        }
    }, [])

    return (
        <section className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.length > 0 && posts.map((post) => (
                    <article
                        key={post._id}
                        className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                    >
                        <img
                            src={post.image}
                            alt={post.caption}
                            className="h-72 w-full object-cover"
                        />

                        <div className="p-4">
                            <p className="text-gray-700">
                                {post.caption}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}