import type {
  Book,
  Character,
  Relationship,
  CreateBookInput,
  CreateCharacterInput,
  CreateRelationshipInput,
  UpdateCharacterInput,
  UpdateRelationshipInput,
  GraphData,
  ApiResponse,
} from '@character-map/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'API request failed');
  }

  return data;
}

// Books
export const booksApi = {
  getAll: () => fetchApi<Book[]>('/books'),
  getById: (id: string) => fetchApi<Book>(`/books/${id}`),
  create: (data: CreateBookInput) =>
    fetchApi<Book>('/books', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<CreateBookInput>) =>
    fetchApi<Book>(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchApi<void>(`/books/${id}`, {
      method: 'DELETE',
    }),
  getGraph: (id: string) => fetchApi<GraphData>(`/books/${id}/graph`),
};

// Characters
export const charactersApi = {
  getAll: (bookId: string) =>
    fetchApi<Character[]>(`/characters?bookId=${bookId}`),
  getById: (id: string) => fetchApi<Character>(`/characters/${id}`),
  create: (data: CreateCharacterInput) =>
    fetchApi<Character>('/characters', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: UpdateCharacterInput) =>
    fetchApi<Character>(`/characters/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchApi<void>(`/characters/${id}`, {
      method: 'DELETE',
    }),
};

// Relationships
export const relationshipsApi = {
  getAll: (bookId: string) =>
    fetchApi<Relationship[]>(`/relationships?bookId=${bookId}`),
  getById: (id: string) => fetchApi<Relationship>(`/relationships/${id}`),
  create: (data: CreateRelationshipInput) =>
    fetchApi<Relationship>('/relationships', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: UpdateRelationshipInput) =>
    fetchApi<Relationship>(`/relationships/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    fetchApi<void>(`/relationships/${id}`, {
      method: 'DELETE',
    }),
};

