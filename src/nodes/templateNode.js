import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TemplateNode = ({ id }) => {
  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-data`,
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-result`,
    },
  ];

  return (
    <BaseNode title="Template" handles={handles}>
      <div>Formats input using a template.</div>
    </BaseNode>
  );
};
