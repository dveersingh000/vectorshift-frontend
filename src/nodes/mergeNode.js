import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-a`,
      style: { top: '40%' },
    },
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-b`,
      style: { top: '70%' },
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-out`,
    },
  ];

  return (
    <BaseNode title="Merge" handles={handles}>
      <div>Merges two inputs into one.</div>
    </BaseNode>
  );
};
