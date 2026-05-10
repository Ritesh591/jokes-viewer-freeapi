import { useEffect, useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { ThemeToggle } from "./components/ThemeToggle";
import { JokeCard, type Joke } from "./components/JokeCard";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "https://api.freeapi.app/api/v1/public/randomjokes";

function App() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJokes = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // The API has ~147 pages of 10 jokes. Pick a random page to keep it fresh!
      const randomPage = Math.floor(Math.random() * 140) + 1;
      const res = await fetch(`${API_URL}?page=${randomPage}&limit=10`);
      if (!res.ok) throw new Error("Failed to fetch jokes");
      
      const data = await res.json();
      if (data.success && data.data && data.data.data) {
        setJokes(data.data.data);
      } else {
        throw new Error("Invalid API response format");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans">
      <header className="sticky top-0 z-10 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <Sparkles size={24} className="animate-pulse" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
              Jokes Viewer
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
              Daily Chuckles
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A curated collection of random jokes. Warning: Some might be highly explicit or offensively funny.
            </p>
          </div>
          
          <button
            onClick={fetchJokes}
            disabled={isLoading}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-sm hover:shadow active:scale-95"
          >
            <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
            <span>Shuffle Jokes</span>
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 mb-8">
            <p className="font-medium">Error loading jokes: {error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              // Skeleton loading state
              Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={`skeleton-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-card p-6 rounded-2xl border border-border h-48 animate-pulse flex flex-col gap-4"
                >
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-5/6"></div>
                  <div className="h-4 bg-muted rounded w-4/6"></div>
                  <div className="mt-auto h-6 bg-muted rounded-full w-20"></div>
                </motion.div>
              ))
            ) : (
              jokes.map((joke, index) => (
                <JokeCard key={`${joke.id}-${index}`} joke={joke} index={index} />
              ))
            )}
          </AnimatePresence>
        </div>
        
        {/* Mobile floating action button */}
        <button
          onClick={fetchJokes}
          disabled={isLoading}
          className="md:hidden fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed z-20"
          aria-label="Shuffle Jokes"
        >
          <RefreshCw size={24} className={isLoading ? "animate-spin" : ""} />
        </button>
      </main>
    </div>
  );
}

export default App;
