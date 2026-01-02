import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold mb-4">🎮 Guías Gamer</h1>
      <p className="text-gray-400 text-lg mb-8">
        Encuentra las mejores guías, trucos y walkthroughs de tus juegos favoritos.
      </p>
      <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-medium">
        Ver guías de juego
      </button>
    </main>
  );
}
