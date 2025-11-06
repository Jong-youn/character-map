import { useEffect, useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useGraphStore } from '../store/graphStore';
import { CharacterNode } from './CharacterNode';
import { getLayoutedElements } from '../lib/layout';
import type { LayoutAlgorithm } from '@character-map/types';

const nodeTypes = {
  character: CharacterNode,
};

interface CharacterGraphProps {
  bookId: string;
}

export function CharacterGraph({ bookId }: CharacterGraphProps) {
  const { graphData, isLoading, error, layoutAlgorithm, loadGraph, setLayoutAlgorithm } =
    useGraphStore();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [isApplyingLayout, setIsApplyingLayout] = useState(false);

  useEffect(() => {
    loadGraph(bookId);
  }, [bookId, loadGraph]);

  useEffect(() => {
    if (graphData) {
      const flowNodes: Node[] = graphData.nodes.map((node) => ({
        id: node.id,
        type: 'character',
        position: node.position,
        data: node.data,
      }));

      const flowEdges: Edge[] = graphData.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: 'smoothstep',
        animated: edge.data.relationship.isHierarchical,
      }));

      setNodes(flowNodes);
      setEdges(flowEdges);
    }
  }, [graphData, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const applyLayout = useCallback(
    (algorithm: LayoutAlgorithm) => {
      setIsApplyingLayout(true);
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        nodes,
        edges,
        algorithm
      );
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
      setLayoutAlgorithm(algorithm);
      setTimeout(() => setIsApplyingLayout(false), 300);
    },
    [nodes, edges, setNodes, setEdges, setLayoutAlgorithm]
  );

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">그래프를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-destructive">
          <p className="text-lg font-semibold mb-2">오류가 발생했습니다</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!graphData || nodes.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p className="text-lg mb-2">등록된 인물이 없습니다</p>
          <p className="text-sm">왼쪽 사이드바에서 인물을 추가해보세요</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full relative">
      {/* Layout Controls */}
      <div className="absolute top-4 right-4 z-10 bg-card border rounded-md shadow-lg p-3 space-y-2">
        <div className="text-sm font-semibold mb-2">레이아웃</div>
        <button
          onClick={() => applyLayout('force')}
          disabled={isApplyingLayout}
          className={`w-full px-3 py-2 text-sm rounded border ${
            layoutAlgorithm === 'force'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          } disabled:opacity-50`}
        >
          자연스러운 배치
        </button>
        <button
          onClick={() => applyLayout('hierarchical')}
          disabled={isApplyingLayout}
          className={`w-full px-3 py-2 text-sm rounded border ${
            layoutAlgorithm === 'hierarchical'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          } disabled:opacity-50`}
        >
          계층 구조
        </button>
        <button
          onClick={() => applyLayout('circular')}
          disabled={isApplyingLayout}
          className={`w-full px-3 py-2 text-sm rounded border ${
            layoutAlgorithm === 'circular'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          } disabled:opacity-50`}
        >
          원형 배치
        </button>
        <button
          onClick={() => applyLayout('grid')}
          disabled={isApplyingLayout}
          className={`w-full px-3 py-2 text-sm rounded border ${
            layoutAlgorithm === 'grid'
              ? 'bg-primary text-primary-foreground'
              : 'hover:bg-muted'
          } disabled:opacity-50`}
        >
          격자 배치
        </button>
      </div>

      {/* React Flow */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const character = (node.data as any)?.character;
            return character?.color || '#3b82f6';
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </ReactFlow>
    </div>
  );
}

