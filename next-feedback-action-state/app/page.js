import FeedbackForm from "./feedback-form";

const points = [
  "Server action validates incoming form data",
  "Action state updates the client without manual fetch calls",
  "Responsive editorial layout with a polished visual treatment",
];

export default function Home() {
  return (
    <main className="next-shell">
      <section className="next-hero">
        <p className="next-tag">Day 4 Task</p>
        <h1>Next.js feedback form built with action state</h1>
        <p>
          This version is designed to show the App Router pattern clearly:
          server-side form handling with a client component consuming returned
          action state.
        </p>

        <div className="next-points">
          {points.map((point) => (
            <span key={point}>{point}</span>
          ))}
        </div>
      </section>

      <FeedbackForm />
    </main>
  );
}
