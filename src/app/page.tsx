export default function LoadingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="relative flex items-center justify-center w-100 h-100">
        <div className="absolute inset-0 rounded-full p-[15px] bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 animate-spin">
          <div className="h-full w-full rounded-full bg-black"></div>
        </div>
        <div className="absolute flex flex-col items-center justify-center bg-gray-900 rounded-2xl px-6 py-8 shadow-lg text-center">
          <h1 className="text-xl font-semibold mb-2">
            Olli&apos;s, next program is loading...
          </h1>
          <p className="text-sm text-gray-400">Stay tuned!</p>
          <p className="text-sm text-white underline"><a href="https://www.olliterava.fi">Check out my website!</a></p>
        </div>
      </div>
    </main>
  );
}

