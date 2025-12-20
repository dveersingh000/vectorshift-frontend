import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id }) => {
  const [ms, setMs] = useState(1000);

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-input`,
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  return (
    <BaseNode title="Delay" handles={handles}>
      <label>
        Delay (ms)
        <input
          type="number"
          value={ms}
          onChange={(e) => setMs(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
