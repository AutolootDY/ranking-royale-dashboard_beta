import { useState, useEffect, useCallback } from 'react';
import { LeaderboardEntry, LeaderboardResponse, LeaderboardState } from '@/types/leaderboard';

const WEBHOOK_URL = 'https://investicacademy.app.n8n.cloud/webhook/dis1';
const ONE_DAY = 1000 /*ms*/ * 60 /*s*/ * 60 /*m*/ * 24 /*h*/;
const POLLING_INTERVAL = ONE_DAY; // 86400000 ms

// const POLLING_INTERVAL = 30000; // 30 seconds

// Mock data for development/fallback
const MOCK_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Alex Chen", score: 15420, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", change: "+2" },
  { rank: 2, name: "Sarah Johnson", score: 14850, avatar: "https://images.unsplash.com/photo-1494790108755-2616b612e860?w=100", change: "-1" },
  { rank: 3, name: "Mike Rodriguez", score: 14200, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100", change: "+1" },
  { rank: 4, name: "Emily Davis", score: 13750, change: "0" },
  { rank: 5, name: "James Wilson", score: 13200, change: "+3" },
  { rank: 6, name: "Lisa Thompson", score: 12800, change: "-2" },
  { rank: 7, name: "David Brown", score: 12450, change: "+1" },
  { rank: 8, name: "Maria Garcia", score: 12100, change: "-1" },
  { rank: 9, name: "Kevin Lee", score: 11850, change: "+4" },
  { rank: 10, name: "Amanda Taylor", score: 11500, change: "-3" }
];

export const useLeaderboard = () => {
  const [state, setState] = useState<LeaderboardState>({
    entries: [],
    isLoading: true,
    error: null,
    lastUpdated: null,
  });

  const fetchLeaderboard = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST', // Changed from GET to POST
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true', // Skip ngrok warning page
        },
        body: JSON.stringify({
          action: 'getLeaderboard' // Optional: include request data if needed
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: LeaderboardResponse = await response.json();
      
      if (!data.success) {
        throw new Error('API returned success: false');
      }

      // Sort by rank to ensure proper order
      const sortedEntries = data.data.sort((a, b) => a.rank - b.rank);
      
      setState({
        entries: sortedEntries,
        isLoading: false,
        error: null,
        lastUpdated: new Date(),
      });
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
      
      // Use mock data as fallback for demonstration
      setState({
        entries: MOCK_DATA,
        isLoading: false,
        error: `Using demo data - ${error instanceof Error ? error.message : 'Failed to fetch leaderboard data'}`,
        lastUpdated: new Date(),
      });
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  // Set up polling
  useEffect(() => {
    const interval = setInterval(fetchLeaderboard, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchLeaderboard]);

  const refetch = useCallback(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  return {
    ...state,
    refetch,
  };
};
