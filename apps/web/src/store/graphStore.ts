import { create } from 'zustand';
import type { GraphData, LayoutAlgorithm } from '@character-map/types';
import { booksApi } from '../lib/api';

interface GraphState {
  graphData: GraphData | null;
  isLoading: boolean;
  error: string | null;
  layoutAlgorithm: LayoutAlgorithm;
  selectedNodeId: string | null;
  
  // Actions
  loadGraph: (bookId: string) => Promise<void>;
  setLayoutAlgorithm: (algorithm: LayoutAlgorithm) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  refreshGraph: (bookId: string) => Promise<void>;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  graphData: null,
  isLoading: false,
  error: null,
  layoutAlgorithm: 'force',
  selectedNodeId: null,

  loadGraph: async (bookId: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await booksApi.getGraph(bookId);
      set({ graphData: response.data, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load graph',
        isLoading: false,
      });
    }
  },

  setLayoutAlgorithm: (algorithm: LayoutAlgorithm) => {
    set({ layoutAlgorithm: algorithm });
  },

  setSelectedNodeId: (nodeId: string | null) => {
    set({ selectedNodeId: nodeId });
  },

  refreshGraph: async (bookId: string) => {
    await get().loadGraph(bookId);
  },
}));

