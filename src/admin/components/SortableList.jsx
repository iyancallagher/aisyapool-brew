import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

function computeChangedOrder(reordered) {
  const nextList = reordered.map((item, idx) => ({
    ...item,
    sort_order: idx + 1,
  }));

  const changedItems = nextList
    .filter((item, idx) => item.sort_order !== reordered[idx].sort_order)
    .map(({ id, sort_order }) => ({ id, sort_order }));

  return { nextList, changedItems };
}

function SortableItem({
  item,
  index,
  total,
  disabled,
  layout,
  onMove,
  renderItem,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const dragHandle = (
    <button
      type="button"
      className={cn(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground cursor-grab active:cursor-grabbing touch-none',
        disabled && 'opacity-40 cursor-not-allowed'
      )}
      aria-label="Seret untuk mengubah urutan"
      disabled={disabled}
      {...attributes}
      {...listeners}
    >
      <GripVertical className="h-4 w-4" />
    </button>
  );

  const moveButtons = (
    <div className="inline-flex items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        disabled={disabled || index === 0}
        onClick={() => onMove(index, index - 1)}
        aria-label="Naikkan urutan"
        title="Naikkan"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        disabled={disabled || index === total - 1}
        onClick={() => onMove(index, index + 1)}
        aria-label="Turunkan urutan"
        title="Turunkan"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </Button>
    </div>
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        isDragging && 'z-20 opacity-85 shadow-lg',
        layout === 'grid' ? 'h-full' : ''
      )}
    >
      {renderItem({ item, index, dragHandle, moveButtons, isDragging })}
    </div>
  );
}

export default function SortableList({
  items,
  layout = 'vertical',
  gridClassName = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3',
  disabled = false,
  onReorder,
  renderItem,
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleMove = (oldIndex, newIndex) => {
    if (oldIndex === newIndex || newIndex < 0 || newIndex >= items.length) return;
    const moved = arrayMove(items, oldIndex, newIndex);
    const { nextList, changedItems } = computeChangedOrder(moved);
    if (changedItems.length > 0) {
      onReorder({ nextList, changedItems });
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    handleMove(oldIndex, newIndex);
  };

  const strategy = layout === 'grid' ? rectSortingStrategy : verticalListSortingStrategy;

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((i) => i.id)} strategy={strategy}>
        <div className={layout === 'grid' ? gridClassName : 'space-y-3'}>
          {items.map((item, index) => (
            <SortableItem
              key={item.id}
              item={item}
              index={index}
              total={items.length}
              disabled={disabled}
              layout={layout}
              onMove={handleMove}
              renderItem={renderItem}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
