// En enkel, återanvändbar post-komponent (tar props för VG-kravet)
export default function Post({
    title = "This is The Post Title",
    body = "The Post Body",
  }) {
    return (
      <article className="post">
        <h3 className="post-title">{title}</h3>
        <p className="post-body">{body}</p>
      </article>
    );
  }
  