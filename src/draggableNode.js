// draggableNode.js

const nodeColors = {
  customInput: '#e6fffa',
  customOutput: '#fef5e7', 
  llm: '#f0f9ff',
  text: '#f7fafc',
  math: '#fff5f5',
  filter: '#f0fff4',
  timer: '#fffbeb',
  database: '#f8fafc',
  api: '#fef7ff'
};

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '90px', 
          height: '50px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '8px',
          backgroundColor: nodeColors[type] || '#f7fafc',
          border: '2px solid #e2e8f0',
          justifyContent: 'center', 
          flexDirection: 'column',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transition: 'all 0.2s ease',
          fontSize: '12px',
          fontWeight: '500'
        }} 
        draggable
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        }}
      >
          <span style={{ color: '#2d3748' }}>{label}</span>
      </div>
    );
  };
  