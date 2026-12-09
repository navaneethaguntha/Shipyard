export default function Reviews({ productName }: { productName: string }) {
  const sampleReviews = [
    {
      author: "Aarav M.",
      rating: "★★★★★",
      text: `Been using the ${productName} daily for three weeks—worth every rupee.`,
    },
    {
      author: "Priya K.",
      rating: "★★★★☆",
      text: `Great build quality and fast shipping on the ${productName}.`,
    },
  ];

  return (
    <section style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #e5e7eb" }}>
      <h2>Customer Reviews</h2>
      {sampleReviews.map((review, index) => (
        <div key={index} style={{ marginTop: "1rem" }}>
          <strong>{review.author}</strong> <span>{review.rating}</span>
          <p>{review.text}</p>
        </div>
      ))}
    </section>
  );
}