import { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import type { Character } from '@character-map/types';

interface CharacterNodeProps {
  data: {
    character: Character;
  };
}

export const CharacterNode = memo(({ data }: CharacterNodeProps) => {
  const { character } = data;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle type="target" position={Position.Top} />
      
      <div
        className="px-4 py-3 rounded-lg border-2 bg-card shadow-md min-w-[120px] text-center transition-all hover:shadow-lg cursor-pointer"
        style={{
          borderColor: character.color || '#3b82f6',
          backgroundColor: character.color ? `${character.color}10` : undefined,
        }}
      >
        <div className="font-semibold text-sm">{character.name}</div>
        {character.nickname && (
          <div className="text-xs text-muted-foreground mt-1">"{character.nickname}"</div>
        )}
      </div>

      {/* Hover Tooltip */}
      {isHovered && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-3 bg-popover border rounded-lg shadow-xl z-50 text-sm">
          <div className="font-semibold text-base mb-2">{character.name}</div>
          
          {character.fullName && (
            <div className="mb-2">
              <span className="font-medium">전체 이름:</span> {character.fullName}
            </div>
          )}
          
          {character.nickname && (
            <div className="mb-2">
              <span className="font-medium">별명:</span> {character.nickname}
            </div>
          )}
          
          {character.traits && (
            <div className="mb-2">
              <span className="font-medium">특징:</span> {character.traits}
            </div>
          )}
          
          {character.pages && character.pages.length > 0 && (
            <div className="mb-2">
              <span className="font-medium">등장:</span> {character.pages.join(', ')}p
            </div>
          )}
          
          {character.notes && (
            <div className="mb-2 text-muted-foreground text-xs">
              <span className="font-medium">메모:</span> {character.notes}
            </div>
          )}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

CharacterNode.displayName = 'CharacterNode';

