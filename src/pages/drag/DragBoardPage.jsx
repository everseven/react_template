import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, Space, Typography } from 'antd';

const ITEM_TYPE = 'BOARD_CARD';

function DraggableCard({ item, index, moveCard }) {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: ITEM_TYPE,
      item: { index },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [index],
  );

  const [, drop] = useDrop(
    () => ({
      accept: ITEM_TYPE,
      hover(dragItem) {
        if (dragItem.index !== index) {
          moveCard(dragItem.index, index);
          dragItem.index = index;
        }
      },
    }),
    [index, moveCard],
  );

  return (
    <div ref={(node) => drag(drop(node))}>
      <Card
        hoverable
        style={{
          opacity: isDragging ? 0.5 : 1,
          cursor: 'move',
        }}
      >
        <Typography.Text strong>{item.title}</Typography.Text>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 0, marginTop: 8 }}>
          {item.description}
        </Typography.Paragraph>
      </Card>
    </div>
  );
}

export default function DragBoardPage() {
  const [cards, setCards] = useState([
    { id: 1, title: '需求梳理', description: '确认后台功能模块与权限边界' },
    { id: 2, title: '接口联调', description: '统一走 axios 实例与错误处理' },
    { id: 3, title: '体验优化', description: '加入主题切换、国际化和拖拽能力' },
  ]);

  function moveCard(fromIndex, toIndex) {
    setCards((current) => {
      const next = [...current];
      const dragged = next.splice(fromIndex, 1)[0];
      next.splice(toIndex, 0, dragged);
      return next;
    });
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Typography.Title level={3}>拖拽看板</Typography.Title>
        <Typography.Paragraph type="secondary">
          通过 react-dnd 实现卡片排序，常见于任务管理、工作流编排等后台场景。
        </Typography.Paragraph>
        <div className="drag-grid">
          {cards.map((item, index) => (
            <DraggableCard key={item.id} item={item} index={index} moveCard={moveCard} />
          ))}
        </div>
      </Space>
    </DndProvider>
  );
}