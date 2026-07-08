import { useState, useEffect, useCallback } from 'react';
import { Stroke } from '@workspace/api-client-react/src/generated/api.schemas';
import { useQueryClient } from '@tanstack/react-query';
import { getGetCurrentPaintingQueryKey, getListPaintingsQueryKey } from '@workspace/api-client-react';

export function useCanvasWebsocket() {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [phase, setPhase] = useState<number>(0);
  const [mood, setMood] = useState<string>('');
  const [strokeCount, setStrokeCount] = useState<number>(0);
  const [isThinking, setIsThinking] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  
  const queryClient = useQueryClient();

  useEffect(() => {
    let ws: WebSocket;
    let reconnectTimer: number;

    const connect = () => {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/api/ws`;
      
      ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          switch (data.type) {
            case 'state':
              if (data.strokes) setStrokes(data.strokes);
              setPhase(data.phase || 0);
              setMood(data.mood || '');
              setStrokeCount(data.strokeCount || 0);
              break;
              
            case 'stroke':
              setStrokes(prev => [...prev, data]);
              setStrokeCount(prev => prev + 1);
              setIsThinking(false);
              break;
              
            case 'pause':
              setIsThinking(true);
              break;
              
            case 'phase_change':
              setPhase(data.phase);
              break;
              
            case 'new_painting':
              setStrokes([]);
              setStrokeCount(0);
              queryClient.invalidateQueries({ queryKey: getGetCurrentPaintingQueryKey() });
              break;
              
            case 'painting_complete':
              queryClient.invalidateQueries({ queryKey: getListPaintingsQueryKey() });
              break;
          }
        } catch (err) {
          console.error('WebSocket message parsing error:', err);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        // Reconnect after 3 seconds
        reconnectTimer = window.setTimeout(connect, 3000);
      };

      ws.onerror = (err) => {
        console.error('WebSocket error:', err);
        ws.close();
      };
    };

    connect();

    return () => {
      if (ws) ws.close();
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };
  }, [queryClient]);

  // If we want to initially seed with data from REST
  const seedState = useCallback((initialStrokes: Stroke[], initialPhase: number, initialMood: string, count: number) => {
    if (strokes.length === 0) {
      setStrokes(initialStrokes);
      setPhase(initialPhase);
      setMood(initialMood);
      setStrokeCount(count);
    }
  }, [strokes.length]);

  return {
    strokes,
    phase,
    mood,
    strokeCount,
    isThinking,
    isConnected,
    seedState
  };
}
