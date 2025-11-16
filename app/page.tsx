export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans">
      <main className="flex w-full max-w-4xl flex-col items-start justify-center gap-16 px-8 py-16 sm:px-16">
        {/* Header Section */}
        <div className="w-full space-y-6">
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            Garden House
            <br />
            <span className="text-zinc-400">Productions</span>
          </h1>
          <div className="h-px w-24 bg-zinc-700" />
          <p className="max-w-xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Independent film production studio crafting authentic stories from
            the heartland.
          </p>
        </div>

        {/* Info Section */}
        <div className="grid w-full gap-8 sm:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
              Location
            </h2>
            <p className="text-zinc-300">Nebraska / Iowa</p>
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
              Contact
            </h2>
            <a
              href="mailto:thegardenhouseproductions@gmail.com"
              className="text-zinc-300 transition-colors hover:text-white"
            >
              thegardenhouseproductions@gmail.com
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full border-t border-zinc-800 pt-8">
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} Garden House Productions. All rights
            reserved.
          </p>
        </div>
      </main>
    </div>
  );
}
