import Header from "../components/Header";

function Home({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <Header />

        <div className="bg-slate-800/80 border border-slate-700 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <div className="text-6xl mb-6">💻</div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Are You Ready?
          </h2>

          <p className="text-slate-400 leading-relaxed mb-8">
            Challenge yourself with technology questions covering web
            development, JavaScript, React, databases, networking, and more.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-900/70 rounded-xl p-4">
              <p className="text-2xl font-bold text-indigo-400">10</p>
              <p className="text-sm text-slate-400">Questions</p>
            </div>

            <div className="bg-slate-900/70 rounded-xl p-4">
              <p className="text-2xl font-bold text-indigo-400">15s</p>
              <p className="text-sm text-slate-400">Per Question</p>
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-xl transition duration-200 shadow-lg shadow-indigo-600/20"
          >
            Start Quiz →
          </button>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Learn something new. Challenge your limits.
        </p>
      </div>
    </div>
  );
}

export default Home;
