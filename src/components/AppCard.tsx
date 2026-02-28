import { Star, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppData } from "@/data/apps";

interface AppCardProps {
  app: AppData;
}

const AppCard = ({ app }: AppCardProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/app/${app.id}`)}
      className="glass rounded-2xl p-5 text-left hover:glow-border transition-all duration-300 group animate-scale-in w-full"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl w-14 h-14 flex items-center justify-center rounded-xl bg-secondary shrink-0 group-hover:scale-110 transition-transform">
          {app.icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {app.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">{app.developer}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              {app.rating}
            </span>
            <span className="flex items-center gap-1">
              <Download className="h-3.5 w-3.5" />
              {app.downloads}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
              {app.category}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
};

export default AppCard;
