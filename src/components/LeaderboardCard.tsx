import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { LeaderboardEntry } from '@/types/leaderboard';
import { cn } from '@/lib/utils';

interface LeaderboardCardProps {
  entry: LeaderboardEntry;
  index: number;
}

const getTrophyIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-6 h-6 text-gold animate-trophy-spin" />;
    case 2:
      return <Trophy className="w-6 h-6 text-silver animate-trophy-spin" />;
    case 3:
      return <Trophy className="w-6 h-6 text-bronze animate-trophy-spin" />;
    default:
      return null;
  }
};

const getChangeIcon = (change?: string) => {
  if (!change) return null;
  
  const numChange = parseInt(change);
  if (numChange > 0) {
    return <TrendingUp className="w-4 h-4 text-emerald-500" />;
  } else if (numChange < 0) {
    return <TrendingDown className="w-4 h-4 text-red-500" />;
  }
  return <Minus className="w-4 h-4 text-muted-foreground" />;
};

const getRankStyling = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-gradient-to-r from-gold/20 to-gold/10 border-gold/30 shadow-trophy";
    case 2:
      return "bg-gradient-to-r from-silver/20 to-silver/10 border-silver/30 shadow-lg";
    case 3:
      return "bg-gradient-to-r from-bronze/20 to-bronze/10 border-bronze/30 shadow-lg";
    default:
      return "bg-gradient-secondary border-border/50 shadow-card";
  }
};

export const LeaderboardCard = ({ entry, index }: LeaderboardCardProps) => {
  const isTopThree = entry.rank <= 3;
  
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-glow",
        getRankStyling(entry.rank),
        "animate-slide-up"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Glow effect for top 3 */}
      {isTopThree && (
        <div className="absolute inset-0 bg-gradient-glow opacity-50 animate-glow-pulse" />
      )}
      
      <div className="relative p-4 sm:p-6">
        <div className="flex items-center gap-4">
          {/* Rank and Trophy */}
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-primary text-primary-foreground font-bold text-lg">
            {getTrophyIcon(entry.rank) || entry.rank}
          </div>
          
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-primary/20 border-2 border-primary/30">
            {entry.avatar ? (
              <img
                src={entry.avatar}
                alt={entry.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-primary/60 font-semibold">
                {entry.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          {/* Name and Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground truncate">
                {entry.name}
              </h3>
              {entry.change && (
                <div className="flex items-center gap-1 text-sm">
                  {getChangeIcon(entry.change)}
                  <span className={cn(
                    "font-medium",
                    parseInt(entry.change) > 0 && "text-emerald-500",
                    parseInt(entry.change) < 0 && "text-red-500",
                    parseInt(entry.change) === 0 && "text-muted-foreground"
                  )}>
                    {entry.change}
                  </span>
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              #{entry.rank} • {entry.score.toLocaleString()} points
            </p>
          </div>
          
          {/* Score */}
          <div className="text-right">
            <div className={cn(
              "text-2xl font-bold transition-all duration-300",
              isTopThree ? "text-primary animate-score-pop" : "text-foreground"
            )}>
              {entry.score.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">points</div>
          </div>
        </div>
      </div>
    </div>
  );
};