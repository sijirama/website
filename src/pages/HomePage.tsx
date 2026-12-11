import LandingPage from "@/components/PageAbout";

export default function Home() {
  return (
    <main className="min-h-svh overflow-x-hidden bg-white flex flex-col">
      <div className="relative z-10 mx-auto mt-8 w-full max-w-[64rem] px-4 py-8 md:mt-10 md:px-8 lg:my-auto lg:py-16">
        <LandingPage />
      </div>
    </main>
  );
}
