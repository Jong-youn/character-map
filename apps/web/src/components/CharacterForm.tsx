import { useState } from 'react';
import { charactersApi } from '../lib/api';
import type { CreateCharacterInput } from '@character-map/types';

interface CharacterFormProps {
  bookId: string;
  onSuccess: () => void;
}

export function CharacterForm({ bookId, onSuccess }: CharacterFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<CreateCharacterInput>>({
    name: '',
    fullName: '',
    nickname: '',
    traits: '',
    pages: [],
    notes: '',
    color: '#3b82f6',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) return;

    try {
      await charactersApi.create({
        ...formData,
        bookId,
        name: formData.name,
      } as CreateCharacterInput);
      
      setFormData({
        name: '',
        fullName: '',
        nickname: '',
        traits: '',
        pages: [],
        notes: '',
        color: '#3b82f6',
      });
      setIsOpen(false);
      onSuccess();
    } catch (error) {
      console.error('Failed to create character:', error);
      alert('인물 생성에 실패했습니다.');
    }
  };

  return (
    <div>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          + 인물 추가
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <h3 className="font-semibold text-lg">새 인물 추가</h3>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              이름 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: 해리 포터"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">전체 이름</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: Harry James Potter"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">별명</label>
            <input
              type="text"
              value={formData.nickname}
              onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: 살아남은 소년"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">특징</label>
            <textarea
              value={formData.traits}
              onChange={(e) => setFormData({ ...formData, traits: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              rows={2}
              placeholder="예: 검은 머리, 녹색 눈, 이마의 번개 모양 흉터"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">등장 페이지</label>
            <input
              type="text"
              value={formData.pages?.join(', ')}
              onChange={(e) => setFormData({ 
                ...formData, 
                pages: e.target.value.split(',').map(p => p.trim()).filter(Boolean)
              })}
              className="w-full px-3 py-2 border rounded-md"
              placeholder="예: 1, 15, 23-45"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">색상 (파벌/그룹)</label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full h-10 border rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">메모</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              rows={3}
              placeholder="기타 메모사항"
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

