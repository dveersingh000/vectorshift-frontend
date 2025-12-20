import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const NumberNode = ({ id }) => {
  const [value, setValue] = useState(0);

  const handles = [
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-number`,
    },
  ];

  return (
    <BaseNode title="Number" handles={handles}>
      <label>
        Value
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
    </BaseNode>
  );
};
