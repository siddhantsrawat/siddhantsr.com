import ThemeToggle from "./components/ThemeToggle";
import LiveClock from "./components/LiveClock";
import CursorTrail from "./components/CursorTrail";
import SocialLinks from "./components/SocialLinks";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <CursorTrail />
      <main className="mx-auto max-w-xl px-6 py-12 sm:py-16">
        {/* Header */}
        <header className="mb-7 flex items-center justify-between gap-2">
          <h1 className="text-xl font-semibold">Siddhant Rawat</h1>
          <SocialLinks />
        </header>

        {/* About Section */}
        <section className="mb-7">
          <h2 className="text-md font-semibold mb-4 text-foreground/50">about</h2>
          <div className="text-sm leading-relaxed">
            <p className="mb-5">
              building{" "}
              <a
                href="https://spectar.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                spectar.ai
              </a>{" "}
              at{" "}
              <a
                href="https://basescale.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                basescale.ai
              </a>
            </p>
            <div className="space-y-2">
              {/*<p>learning agent & cloud infrastructure</p>*/}
              <p>software i like → codex, claude, chrome</p>
              <p>things i like → gym, music, tech, stocks</p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-7">
          <h2 className="text-md font-semibold mb-4 text-foreground/50">projects</h2>
          <div className="space-y-2 text-sm leading-relaxed">
            <p>
              <a
                className="font-medium"
                href="https://phasor.so"
                target="_blank"
                rel="noopener noreferrer"
              >
                Phasor
              </a>
              <span className="text-foreground/50"> → </span>
              speech to text
            </p>
            <p>
              <a
                className="font-medium"
                href="https://fetchanymedia.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fetch
              </a>
              <span className="text-foreground/50"> → </span>
              media downloader
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-current/10 flex items-center justify-between text-sm">
          <LiveClock />
          <ThemeToggle />
        </footer>
      </main>
    </div>
  );
}
