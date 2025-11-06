import dagre from 'dagre';
import type { Node, Edge } from 'reactflow';
import type { LayoutAlgorithm } from '@character-map/types';

const NODE_WIDTH = 120;
const NODE_HEIGHT = 60;

export function getLayoutedElements(
  nodes: Node[],
  edges: Edge[],
  algorithm: LayoutAlgorithm
) {
  switch (algorithm) {
    case 'hierarchical':
      return getHierarchicalLayout(nodes, edges);
    case 'circular':
      return getCircularLayout(nodes, edges);
    case 'grid':
      return getGridLayout(nodes, edges);
    case 'force':
    default:
      return getForceLayout(nodes, edges);
  }
}

// Hierarchical layout using Dagre
function getHierarchicalLayout(nodes: Node[], edges: Edge[]) {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({
    rankdir: 'TB', // Top to Bottom
    align: 'UL',
    nodesep: 80,
    ranksep: 100,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - NODE_WIDTH / 2,
        y: nodeWithPosition.y - NODE_HEIGHT / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

// Force-directed layout (simple simulation)
function getForceLayout(nodes: Node[], edges: Edge[]) {
  const layoutedNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    const radius = Math.max(200, nodes.length * 30);
    
    return {
      ...node,
      position: {
        x: Math.cos(angle) * radius + 400,
        y: Math.sin(angle) * radius + 300,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

// Circular layout
function getCircularLayout(nodes: Node[], edges: Edge[]) {
  const radius = Math.max(250, nodes.length * 40);
  const centerX = 400;
  const centerY = 300;

  const layoutedNodes = nodes.map((node, i) => {
    const angle = (i / nodes.length) * 2 * Math.PI;
    return {
      ...node,
      position: {
        x: centerX + radius * Math.cos(angle) - NODE_WIDTH / 2,
        y: centerY + radius * Math.sin(angle) - NODE_HEIGHT / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

// Grid layout
function getGridLayout(nodes: Node[], edges: Edge[]) {
  const cols = Math.ceil(Math.sqrt(nodes.length));
  const spacing = 200;

  const layoutedNodes = nodes.map((node, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;

    return {
      ...node,
      position: {
        x: col * spacing + 100,
        y: row * spacing + 100,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

