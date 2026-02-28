import { useParams, useNavigate } from "react-router-dom";
import { getAppById } from "@/data/apps";
import {
  ArrowLeft, Star, Download, ExternalLink, Shield, CheckCircle2,
  XCircle, Users, Lightbulb, BookOpen, Smartphone, Info, ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Section = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
  <div className="glass rounded-2xl p-6 animate-fade-up">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 rounded-xl bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h2 className="text-xl font-display font-semibold">{title}</h2>
    </div>
    {children}
  </div>
);

const AppDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = getAppById(id || "");

  if (!app) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground mb-4">App not found</p>
          <button onClick={() => navigate("/")} className="text-primary hover:underline">Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <button onClick={() => navigate("/")} className="p-2 rounded-xl hover:bg-secondary transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl">{app.icon}</span>
            <span className="font-display font-semibold truncate">{app.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-6 max-w-4xl">
        {/* App Header Card */}
        <div className="glass rounded-2xl p-6 animate-fade-up">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="text-6xl w-20 h-20 flex items-center justify-center rounded-2xl bg-secondary shrink-0">
              {app.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-display font-bold">{app.name}</h1>
              <p className="text-muted-foreground mt-1">{app.developer}</p>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <Badge variant="outline" className="border-primary/30 text-primary">{app.category}</Badge>
                <span className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-warning text-warning" /> {app.rating}
                  <span className="text-muted-foreground">({app.reviews})</span>
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Download className="h-4 w-4" /> {app.downloads}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{app.description}</p>
              <div className="flex flex-wrap gap-2 mt-4 text-xs text-muted-foreground">
                <span className="px-3 py-1 rounded-full bg-secondary">v{app.version}</span>
                <span className="px-3 py-1 rounded-full bg-secondary">{app.size}</span>
                <span className="px-3 py-1 rounded-full bg-secondary">Updated {app.updated}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Download Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-4 flex items-center gap-4 hover:glow-border transition-all group">
            <div className="p-3 rounded-xl bg-success/10">
              <Smartphone className="h-6 w-6 text-success" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Google Play Store</p>
              <p className="text-xs text-muted-foreground">Download for Android</p>
            </div>
            <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-4 flex items-center gap-4 hover:glow-border transition-all group">
            <div className="p-3 rounded-xl bg-info/10">
              <Smartphone className="h-6 w-6 text-info" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Apple App Store</p>
              <p className="text-xs text-muted-foreground">Download for iOS</p>
            </div>
            <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>

        {/* Overview */}
        <Section title="App Overview" icon={Info}>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Purpose</h3>
              <p className="text-sm leading-relaxed">{app.purpose}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Target Users</h3>
              <div className="flex flex-wrap gap-2">
                {app.targetUsers.map((u) => (
                  <span key={u} className="flex items-center gap-1.5 text-sm px-3 py-1 rounded-full bg-secondary">
                    <Users className="h-3.5 w-3.5 text-primary" /> {u}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {app.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Usage Guide */}
        <Section title="How to Use" icon={BookOpen}>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Installation Steps</h3>
              <div className="space-y-2">
                {app.installSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Account Creation</h3>
              <div className="space-y-2">
                {app.accountSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-info/10 text-info flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Feature Guides */}
        <Section title="Step-by-Step Guides" icon={Lightbulb}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {app.featureGuides.map((guide) => (
              <div key={guide.title} className="p-4 rounded-xl bg-secondary/50 border border-border/30">
                <div className="flex items-center gap-2 mb-2">
                  <ChevronRight className="h-4 w-4 text-primary" />
                  <h4 className="font-semibold text-sm">{guide.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{guide.description}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Navigation & Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Navigation Tips" icon={Smartphone}>
            <ul className="space-y-2">
              {app.navigationTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm">
                  <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  {tip}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Beginner Tips" icon={Lightbulb}>
            <ul className="space-y-2">
              {app.beginnerTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm">
                  <Star className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                  {tip}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Advantages" icon={CheckCircle2}>
            <ul className="space-y-2">
              {app.pros.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Disadvantages" icon={XCircle}>
            <ul className="space-y-2">
              {app.cons.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm">
                  <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Privacy & Similar Apps */}
        <Section title="Privacy & Security" icon={Shield}>
          <p className="text-sm leading-relaxed text-muted-foreground">{app.privacyInfo}</p>
        </Section>

        <div className="glass rounded-2xl p-6 animate-fade-up">
          <h2 className="text-xl font-display font-semibold mb-4">Similar Apps</h2>
          <div className="flex flex-wrap gap-2">
            {app.similarApps.map((name) => (
              <span key={name} className="px-4 py-2 rounded-xl bg-secondary text-sm hover:bg-secondary/80 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer spacer */}
      <div className="h-12" />
    </div>
  );
};

export default AppDetail;
