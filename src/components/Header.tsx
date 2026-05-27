import { Brain, Activity } from "lucide-react";

interface HeaderProps {
  liveIndicator?: boolean;
}

export default function Header({ liveIndicator = false }: HeaderProps) {
  return (
    <header className="border-b border-sky-100 bg-white/85 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm leading-none text-slate-950">
              AI Job Intelligence
            </p>
            <p className="text-xs text-slate-500 mt-0.5 leading-none">
              Resume Automation Dashboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {liveIndicator && (
            <div className="flex items-center gap-2 text-xs font-mono">
              <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-primary">PIPELINE RUNNING</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-[hsl(142_71%_45%)] animate-pulse" />
            n8n connected
          </div>
        </div>
      </div>
    </header>
  );
}
