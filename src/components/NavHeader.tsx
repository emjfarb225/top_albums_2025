import { Link, useLocation } from "react-router-dom";
import { Disc3, Users, ListMusic, Trophy } from "lucide-react";

const NavHeader = () => {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <Disc3 className="h-5 w-5 text-primary animate-spin-slow" />
          <span className="font-display text-lg text-foreground">
            Top Albums <span className="text-gradient-retro italic">2025</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            to="/"
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-body text-xs uppercase tracking-wider transition-colors ${
              pathname === "/"
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ListMusic className="h-3.5 w-3.5" />
            Submit
          </Link>
          <Link
            to="/gallery"
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-body text-xs uppercase tracking-wider transition-colors ${
              pathname === "/gallery"
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Gallery
          </Link>
          <Link
            to="/leaderboard"
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-body text-xs uppercase tracking-wider transition-colors ${
              pathname === "/leaderboard"
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            Top
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavHeader;
