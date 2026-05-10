import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface Joke {
  id: number;
  content: string;
  categories: string[];
}

interface JokeCardProps {
  joke: Joke;
  index: number;
  className?: string;
}

export function JokeCard({ joke, index, className }: JokeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      className={cn(
        "bg-card text-card-foreground p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4",
        className
      )}
    >
      <div className="flex-1">
        <p className="text-lg md:text-xl font-medium leading-relaxed">{joke.content}</p>
      </div>
      
      {joke.categories && joke.categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {joke.categories.map((category, i) => (
            <span 
              key={i} 
              className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full uppercase tracking-wider bg-primary/10 text-primary"
            >
              {category}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
