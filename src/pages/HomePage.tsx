import LandingPage from "@/components/PageAbout";

export default function Home() {
  return (
    <main className="h-[105.263svh] overflow-hidden bg-white">
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[64rem] items-center px-4 py-6 md:px-8 lg:py-8">
        <LandingPage />
      </div>
    </main>
  );
}
