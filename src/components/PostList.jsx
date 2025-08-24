import Post from "./Post.jsx";

export default function PostList() {
  // VG: generera via array + map
  const posts = [
    { id: 1, title: "This is The Post Title", body: "The Post Body" },
    { id: 2, title: "This is The Post Title", body: "The Post Body" },
    { id: 3, title: "This is The Post Title", body: "The Post Body" },
  ];

  return (
    <section aria-label="Posts" className="posts" id="about">
      {posts.map((p) => (
        <Post key={p.id} title={p.title} body={p.body} />
      ))}
    </section>
  );
}
