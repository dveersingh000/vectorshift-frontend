import { Handle, Position } from 'reactflow';
import '../styles/nodes.css';

export const BaseNode = ({
  title,
  handles = [],
  children,
  width = 220,
}) => {
  return (
    <div className="base-node" style={{ width }}>
      {/* Header */}
      <div className="base-node__header">
        {title}
      </div>

      {/* Handles */}
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}

      {/* Body */}
      <div className="base-node__body">
        {children}
      </div>
    </div>
  );
};
