// timerNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const fields = [
    {
      name: 'delay',
      label: 'Delay (ms)',
      type: 'number',
      defaultValue: '1000'
    },
    {
      name: 'repeat',
      label: 'Repeat',
      type: 'select',
      defaultValue: 'once',
      options: [
        { value: 'once', label: 'Once' },
        { value: 'interval', label: 'Interval' }
      ]
    }
  ];

  const handles = [
    {
      type: 'target',
      position: Position.Left,
      id: `${id}-trigger`
    },
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Timer"
      fields={fields}
      handles={handles}
      style={{ backgroundColor: '#fffbeb' }}
    />
  );
};