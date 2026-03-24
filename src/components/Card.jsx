function Card({ title, description }) {
  return (
    <article className="card">
      <h4>{title}</h4>
      <p>{description}</p>
    </article>
  );
}

export default Card;
