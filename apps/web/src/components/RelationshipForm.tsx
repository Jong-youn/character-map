import { useState } from 'react';
import { relationshipsApi } from '../lib/api';
import type { Character, CreateRelationshipInput } from '@character-map/types';

interface RelationshipFormProps {
  bookId: string;
  characters: Character[];
  onSuccess: () => void;
}

export function RelationshipForm({ bookId, characters, onSuccess }: RelationshipFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<CreateRelationshipInput>>({
    characterAId: '',
    characterBId: '',
    relationshipType: '',
    isHierarchical: false,
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.characterAId || !formData.characterBId || !formData.relationshipType) {
      return;
    }

    try {
      await relationshipsApi.create({
        ...formData,
        bookId,
      } as CreateRelationshipInput);
      
      setFormData({
        characterAId: '',
        characterBId: '',
        relationshipType: '',
        isHierarchical: false,
        description: '',
      });
      setIsOpen(false);
      onSuccess();
    } catch (error) {
      console.error('Failed to create relationship:', error);
      alert('관계 생성에 실패했습니다.');
    }
  };

  if (characters.length < 2) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <p>관계를 만들려면 최소 2명의 인물이 필요합니다.</p>
        <p className="text-sm mt-2">먼저 인물을 추가해주세요.</p>
      </div>
    );
  }

  return (
    <div>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          + 관계 추가
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <h3 className="font-semibold text-lg">새 관계 추가</h3>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              첫 번째 인물 <span className="text-destructive">*</span>
            </label>
            <select
              value={formData.characterAId}
              onChange={(e) => setFormData({ ...formData, characterAId: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              required
            >
              <option value="">선택하세요</option>
              {characters.map((char) => (
                <option key={char.id} value={char.id}>
                  {char.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              두 번째 인물 <span className="text-destructive">*</span>
            </label>
            <select
              value={formData.characterBId}
              onChange={(e) => setFormData({ ...formData, characterBId: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              required
            >
              <option value="">선택하세요</option>
              {characters
                .filter((char) => char.id !== formData.characterAId)
                .map((char) => (
                  <option key={char.id} value={char.id}>
                    {char.name}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              관계 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={formData.relationshipType}
              onChange={(e) => setFormData({ ...formData, relationshipType: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: 친구, 모녀, 동료, 연인"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="hierarchical"
              checked={formData.isHierarchical}
              onChange={(e) => setFormData({ ...formData, isHierarchical: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="hierarchical" className="text-sm">
              상하관계 (예: 부모-자식, 상사-부하)
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">설명</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              rows={3}
              placeholder="관계에 대한 추가 설명"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
            >
              추가
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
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

