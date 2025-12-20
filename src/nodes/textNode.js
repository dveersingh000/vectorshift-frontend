import { useState, useEffect, useMemo, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Extract variables
  const variables = useMemo(() => {
    const vars = new Set();
    let match;
    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      vars.add(match[1]);
    }
    return Array.from(vars);
  }, [text]);

  // Auto resize
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = 'auto';
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + 'px';
  }, [text]);

  // Build handles 
  const handles = useMemo(() => {
    const inputHandles = variables.map((variable, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-var-${variable}`,
      style: { top: `${30 + index * 20}%` },
    }));

    const outputHandle = {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
    };

    return [...inputHandles, outputHandle];
  }, [variables, id]);

  return (
    <BaseNode title="Text" handles={handles} width={280}>
      <label>
        Text
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={1}
          style={{ resize: 'none', overflow: 'hidden' }}
        />
      </label>
    </BaseNode>
  );
};
