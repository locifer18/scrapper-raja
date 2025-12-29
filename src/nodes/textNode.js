// textNode.js

import { useState, useEffect, useMemo } from 'react';
import { Handle, Position } from 'reactflow';

const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (!variables.includes(match[1])) {
      variables.push(match[1]);
    }
  }
  return variables;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const variables = useMemo(() => extractVariables(currText), [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Dynamic sizing based on text content
  const textLines = currText.split('\n').length;
  const textLength = currText.length;
  // const dynamicWidth = Math.max(200, Math.min(400, textLength * 8 + 100));
  // const dynamicHeight = Math.max(100, textLines * 20 + 80);

  return (
    <div style={{
      width: 200,
      // height: dynamicHeight, 
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      backgroundColor: '#f7fafc',
      padding: '12px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {/* Variable handles on the left */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{
            top: `${20 + (index * 25)}px`,
            backgroundColor: '#4299e1'
          }}
        />
      ))}

      <div style={{ fontWeight: 'bold', marginBottom: '8px', color: '#2d3748' }}>
        Text
      </div>

      <div style={{ marginBottom: '8px' }}>
        <label style={{ fontSize: '12px', color: '#4a5568', display: 'block' }}>
          Text:
          <textarea
            value={currText}
            onChange={handleTextChange}
            style={{
              width: '100%',
                  fontSize: '12px',
                  marginTop: '4px',
                  padding: '4px',
                  border: '1px solid #cbd5e0',
                  borderRadius: '4px',
                  resize: 'none',
                  overflow: 'hidden'
            }}
            rows={Math.max(2, textLines)}
          />
        </label>
      </div>

      {/* Variables display */}
      {variables.length > 0 && (
        <div style={{ fontSize: '10px', color: '#718096' }}>
          Variables: {variables.join(', ')}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ backgroundColor: '#48bb78' }}
      />
    </div>
  );
}
