import { useState, useEffect, useMemo, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

/**
 * Regex to capture {{ variableName }}
 * Valid JS variable names only
 */
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  /* -----------------------------
     1️⃣ Auto-resize textarea
  ------------------------------*/
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = 'auto';
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + 'px';
  }, [text]);

  /* -----------------------------
     2️⃣ Extract variables
  ------------------------------*/
  useEffect(() => {
    const found = new Set();
    let match;

    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      found.add(match[1]);
    }

    setVariables([...found]);
  }, [text]);

  /* -----------------------------
     3️⃣ Build handles dynamically
  ------------------------------*/
  const handles = useMemo(() => {
    const variableHandles = variables.map((variable, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${variable}`,
      style: {
        top: `${30 + index * 20}%`,
      },
    }));

    const outputHandle = {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
    };

    return [...variableHandles, outputHandle];
  }, [variables, id]);

  return (
    <BaseNode title="Text" handles={handles} width={280}>
      <label>
        Text
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type text with {{variables}}"
          rows={1}
          style={{ resize: 'none', overflow: 'hidden' }}
        />
      </label>
    </BaseNode>
  );
};
