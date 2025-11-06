import { useState } from 'react';
import { BookSelector } from './components/BookSelector';
import { CharacterGraph } from './components/CharacterGraph';
import { Sidebar } from './components/Sidebar';

function App() {
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">📚 Character Map</h1>
          <p className="text-sm opacity-90">책 인물 관계도 시각화</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar selectedBookId={selectedBookId} />

        {/* Main Area */}
        <main className="flex-1 flex flex-col">
          {/* Book Selector */}
          <div className="border-b p-4">
            <BookSelector
              selectedBookId={selectedBookId}
              onSelectBook={setSelectedBookId}
            />
          </div>

          {/* Graph Visualization */}
          <div className="flex-1 relative">
            {selectedBookId ? (
              <CharacterGraph bookId={selectedBookId} />
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-lg mb-2">책을 선택하거나 새로 만들어보세요</p>
                  <p className="text-sm">
                    왼쪽 상단에서 책을 선택하면 인물 관계도가 표시됩니다
                  </p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

