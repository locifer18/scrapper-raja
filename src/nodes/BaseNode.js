import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  id,
  data,
  title,
  fields = [],
  handles = [],
  style = {},
  children
}) => {
  const [fieldValues, setFieldValues] = useState(() => {
    const initial = {};
    fields.forEach(field => {
      initial[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    return initial;
  });

  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({ ...prev, [fieldName]: value }));
  };

  const defaultStyle = {
    width: 200,
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    padding: '12px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    ...style
  };



  return (
    <div style={defaultStyle}>
      {handles.map((handle, index) => (
        <Handle
          key={index}
          type={handle.type}
          position={handle.position}
          id={handle.id || `${id}-${handle.type}-${index}`}
          style={handle.style || {}}
        />
      ))}

      <div style={{ fontWeight: 'bold', marginBottom: '8px', color: '#2d3748' }}>
        {title}
      </div>

      {fields.map((field, index) => (
        <div key={index} style={{ marginBottom: '4px' }}>
          <label style={{ fontSize: '12px', color: '#4a5568' }}>
            {field.label}:
            {field.type === 'select' ? (
              <select
                value={fieldValues[field.name]}
                onChange={(e) => handleFieldChange(field.name, e.target.value)}
                style={{ marginLeft: '4px', fontSize: '12px' }}
              >
                {field.options.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <textarea
                value={fieldValues[field.name]}
                onChange={(e) => {
                  handleFieldChange(field.name, e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = e.target.scrollHeight + 'px';
                }}
                ref={(el) => {
                  if (el) {
                    el.style.height = 'auto';
                    el.style.height = el.scrollHeight + 'px';
                  }
                }}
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
              />

            )}
          </label>
        </div>
      ))}

      {children}
    </div>
  );
};