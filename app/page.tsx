import Header from "../components/Header";
import HomePage from "../components/HomePage";

export default function Home() {
  return (
    <div className="min-w-full h-full bg-(--primary-bg)">
      <Header />
      <main className="">
        <HomePage />
      </main>
    </div>
  );
}
