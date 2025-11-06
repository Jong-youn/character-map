import { z } from 'zod';

// ============================================================================
// Book Types
// ============================================================================

export const BookSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, 'Title is required'),
  author: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Book = z.infer<typeof BookSchema>;

export const CreateBookSchema = BookSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateBookInput = z.infer<typeof CreateBookSchema>;

// ============================================================================
// Character Types
// ============================================================================

export const CharacterSchema = z.object({
  id: z.string().uuid(),
  bookId: z.string().uuid(),
  name: z.string().min(1, 'Name is required'),
  fullName: z.string().optional(),
  nickname: z.string().optional(),
  traits: z.string().optional(),
  pages: z.array(z.string()).default([]),
  notes: z.string().optional(),
  color: z.string().optional(), // For faction/group coloring
  hierarchyLevel: z.number().optional(), // For hierarchical relationships
  metadata: z.record(z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Character = z.infer<typeof CharacterSchema>;

export const CreateCharacterSchema = CharacterSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateCharacterInput = z.infer<typeof CreateCharacterSchema>;

export const UpdateCharacterSchema = CreateCharacterSchema.partial().extend({
  name: z.string().min(1, 'Name is required').optional(),
});

export type UpdateCharacterInput = z.infer<typeof UpdateCharacterSchema>;

// ============================================================================
// Relationship Types
// ============================================================================

export const RelationshipSchema = z.object({
  id: z.string().uuid(),
  bookId: z.string().uuid(),
  characterAId: z.string().uuid(),
  characterBId: z.string().uuid(),
  relationshipType: z.string().min(1, 'Relationship type is required'), // e.g., "모녀", "친구", "동료"
  isHierarchical: z.boolean().default(false), // For future: parent-child, boss-employee
  description: z.string().optional(),
  metadata: z.record(z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Relationship = z.infer<typeof RelationshipSchema>;

export const CreateRelationshipSchema = RelationshipSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateRelationshipInput = z.infer<typeof CreateRelationshipSchema>;

export const UpdateRelationshipSchema = CreateRelationshipSchema.partial();

export type UpdateRelationshipInput = z.infer<typeof UpdateRelationshipSchema>;

// ============================================================================
// Graph Data Types (for visualization)
// ============================================================================

export interface GraphNode {
  id: string;
  data: {
    character: Character;
  };
  position: { x: number; y: number };
  type?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  data: {
    relationship: Relationship;
  };
  type?: string;
  animated?: boolean;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// ============================================================================
// Layout Types
// ============================================================================

export type LayoutAlgorithm = 'force' | 'hierarchical' | 'circular' | 'grid';

export interface LayoutOptions {
  algorithm: LayoutAlgorithm;
  direction?: 'TB' | 'LR' | 'BT' | 'RL'; // For hierarchical layout
  spacing?: {
    node: number;
    rank: number;
  };
}

