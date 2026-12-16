import React from "react";

function WelcomeCard({ name }) {
  return (
    <section className="welcome-card">
      <h1>Hello, {name}!</h1>
      <p>This is a clean JSX demo component.</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <WelcomeCard name="Rohan" />
    </main>
  );
}
