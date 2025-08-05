import { RefreshCw, Trophy, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { LeaderboardCard } from './LeaderboardCard';
import { LoadingSpinner } from './LoadingSpinner';
import { ThemeToggle } from './ThemeToggle';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const Leaderboard = () => {
  const { entries, isLoading, error, lastUpdated, refetch } = useLeaderboard();

  const formatLastUpdated = (date: Date | null) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    if (minutes > 0) return `${minutes}m ago`;
    return `${seconds}s ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_50%)]" />
      
      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-gradient-primary shadow-glow">
              <Trophy className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Leaderboard
              </h1>
              <p className="text-muted-foreground text-lg">
                Top 10 Players • Updated {formatLastUpdated(lastUpdated)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {error ? (
                <WifiOff className="w-4 h-4 text-red-500" />
              ) : (
                <Wifi className="w-4 h-4 text-emerald-500" />
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={refetch}
              disabled={isLoading}
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80"
            >
              <RefreshCw className={cn(
                "w-4 h-4",
                isLoading && "animate-spin"
              )} />
            </Button>
            <ThemeToggle />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <div>
                  <h3 className="font-semibold text-destructive">Connection Error</h3>
                  <p className="text-sm text-destructive/80">{error}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={refetch}
                    className="mt-2 border-destructive/30 text-destructive hover:bg-destructive/10"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </div>
          )}

          {isLoading && entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <LoadingSpinner size="lg" />
              <p className="text-muted-foreground mt-4">Loading leaderboard...</p>
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-16">
              <Trophy className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Data Available</h3>
              <p className="text-muted-foreground">
                Leaderboard data will appear here once available.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.slice(0, 10).map((entry, index) => (
                <LeaderboardCard
                  key={`${entry.rank}-${entry.name}`}
                  entry={entry}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-muted-foreground text-sm">
          <p>Updates every day at 12:00 PM Thailand time.</p>
        </div>
      </div>
    </div>
  );
};