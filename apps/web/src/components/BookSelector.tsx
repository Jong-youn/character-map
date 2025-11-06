import { useState, useEffect } from 'react';
import { booksApi } from '../lib/api';
import type { Book } from '@character-map/types';

interface BookSelectorProps {
  selectedBookId: string | null;
  onSelectBook: (bookId: string | null) => void;
}

export function BookSelector({ selectedBookId, onSelectBook }: BookSelectorProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const response = await booksApi.getAll();
      setBooks(response.data || []);
    } catch (error) {
      console.error('Failed to load books:', error);
    }
  };

  const handleCreateBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle.trim()) return;

    try {
      const response = await booksApi.create({
        title: newBookTitle,
        author: newBookAuthor || undefined,
      });
      setBooks([...books, response.data!]);
      onSelectBook(response.data!.id);
      setNewBookTitle('');
      setNewBookAuthor('');
      setIsCreating(false);
    } catch (error) {
      console.error('Failed to create book:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <select
          className="flex-1 px-3 py-2 border rounded-md bg-background"
          value={selectedBookId || ''}
          onChange={(e) => onSelectBook(e.target.value || null)}
        >
          <option value="">책을 선택하세요</option>
          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title} {book.author && `- ${book.author}`}
            </option>
          ))}
        </select>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          + 새 책
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreateBook} className="p-4 border rounded-md space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">
              책 제목 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={newBookTitle}
              onChange={(e) => setNewBookTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: 해리포터와 마법사의 돌"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">저자</label>
            <input
              type="text"
              value={newBookAuthor}
              onChange={(e) => setNewBookAuthor(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: J.K. 롤링"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
            >
              생성
            </button>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 border rounded-md hover:bg-muted"
            >
              취소
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

