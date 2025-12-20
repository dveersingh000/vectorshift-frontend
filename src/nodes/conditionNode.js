import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-input`,
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-true`,
      style: { top: '40%' },
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-false`,
      style: { top: '70%' },
    },
  ];

  return (
    <BaseNode title="Condition" handles={handles}>
      <div>Evaluates a boolean condition.</div>
    </BaseNode>
  );
};
