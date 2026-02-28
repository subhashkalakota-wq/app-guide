import { useState } from "react";
import { Smartphone, TrendingUp, Search as SearchIcon } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import AppCard from "@/components/AppCard";
import { searchApps, appsDatabase } from "@/data/apps";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const [results, setResults] = useState(appsDatabase);
  const [searched, setSearched] = useState(false);

  const handleSearch = (query: string) => {
    setResults(searchApps(query));
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-8">
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />

        <div className="relative z-10 container mx-auto px-4 pt-16 pb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-up">
            <Smartphone className="h-4 w-4" />
            App Guide Generator
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Discover <span className="text-gradient">Any App</span> Instantly
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Search for any mobile app and get a complete guide — features, usage tips, download links, and more.
          </p>
          <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="container mx-auto px-4 pb-20">
        <div className="flex items-center gap-2 mb-6">
          {searched ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <SearchIcon className="h-4 w-4" />
              <span className="text-sm">{results.length} app{results.length !== 1 ? "s" : ""} found</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">Popular Apps</span>
            </div>
          )}
        </div>

        {results.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No apps found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
