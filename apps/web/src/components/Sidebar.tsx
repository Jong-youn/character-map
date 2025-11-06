import { useState, useEffect } from 'react';
import { charactersApi } from '../lib/api';
import { CharacterForm } from './CharacterForm';
import { RelationshipForm } from './RelationshipForm';
import type { Character } from '@character-map/types';

interface SidebarProps {
  selectedBookId: string | null;
}

export function Sidebar({ selectedBookId }: SidebarProps) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeTab, setActiveTab] = useState<'characters' | 'relationships'>('characters');

  useEffect(() => {
    if (selectedBookId) {
      loadCharacters();
    } else {
      setCharacters([]);
    }
  }, [selectedBookId]);

  const loadCharacters = async () => {
    if (!selectedBookId) return;
    try {
      const response = await charactersApi.getAll(selectedBookId);
      setCharacters(response.data || []);
    } catch (error) {
      console.error('Failed to load characters:', error);
    }
  };

  if (!selectedBookId) {
    return null;
  }

  return (
    <aside className="w-80 border-r bg-card overflow-y-auto">
      {/* Tabs */}
      <div className="border-b flex">
        <button
          onClick={() => setActiveTab('characters')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'characters'
              ? 'border-b-2 border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          인물
        </button>
        <button
          onClick={() => setActiveTab('relationships')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'relationships'
              ? 'border-b-2 border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          관계
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'characters' ? (
          <div className="space-y-4">
            <CharacterForm bookId={selectedBookId} onSuccess={loadCharacters} />
            
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-3">등록된 인물 ({characters.length})</h3>
              <div className="space-y-2">
                {characters.map((character) => (
                  <div
                    key={character.id}
                    className="p-3 border rounded-md hover:bg-muted cursor-pointer"
                    style={{ borderLeftColor: character.color, borderLeftWidth: '4px' }}
                  >
                    <div className="font-medium">{character.name}</div>
                    {character.fullName && (
                      <div className="text-sm text-muted-foreground">{character.fullName}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <RelationshipForm
            bookId={selectedBookId}
            characters={characters}
            onSuccess={loadCharacters}
          />
        )}
      </div>
    </aside>
  );
}

