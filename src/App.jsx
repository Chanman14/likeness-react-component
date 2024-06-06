import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Protect your likeness</h1>
      <p>Fake giveaways and scam DMs use creators' faces. Check regularly where yours is used.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Keep screenshots and links when you file a report.</small></p>
    </main>
  );
}
