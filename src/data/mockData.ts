export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  online?: boolean;
  email?: string;
}

export interface Message {
  id: string;
  userId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  fileUrl?: string;
  fileName?: string;
}

export interface Chat {
  id: string;
  userId: string;
  lastMessage: string;
  timestamp: Date;
  unread: boolean;
  messages: Message[];
}

export interface Group {
  id: string;
  name: string;
  participants: number;
  color: string;
  lastMessage?: string;
  timestamp?: Date;
  messages: Message[];
  members: User[];
  media: string[];
}

export const users: User[] = [
  { id: '1', name: 'Huzaifa', phone: '1-253-428-5231', email: 'huzaifa@k7loud.co', online: true },
  { id: '2', name: 'Kainat', phone: '1-202-555-0156', email: 'kainat@k7loud.co', online: false },
  { id: '3', name: 'Rana Sohaib', phone: '1-415-555-0198', email: 'rana.sohaib@k7loud.co', online: true },
  { id: '4', name: 'Kai Larsson', phone: '1-718-555-0123', email: 'kai.larsson@k7loud.co', online: false },
  { id: '5', name: 'Janet Cooper', phone: '(855) 555-0117', email: 'janet.cooper@k7loud.co', online: true },
  { id: '6', name: 'Wade Warren', phone: '(684) 555-0134', email: 'wade.warren@k7loud.co', online: false },
  { id: '7', name: 'Cameron Williamson', phone: '(704) 555-0127', email: 'cameron.williamson@k7loud.co', online: true },
  { id: '8', name: 'Esther Howard', phone: '(201) 555-0124', email: 'esther.howard@k7loud.co', online: false },
  { id: '9', name: 'Brooklyn Simmons', phone: '(302) 555-0107', email: 'brooklyn.simmons@k7loud.co', online: true },
  { id: '10', name: 'Leslie Alexander', phone: '(252) 555-0118', email: 'leslie.alexander@k7loud.co', online: true },
  { id: '11', name: 'Jenny Wilson', phone: '(907) 555-0101', email: 'jenny.wilson@k7loud.co', online: false },
  { id: '12', name: 'Guy Hawkins', phone: '(229) 555-0109', email: 'guy.hawkins@k7loud.co', online: true },
];

export const groups: Group[] = [
  {
    id: 'g1',
    name: '#Competitors',
    participants: 13,
    color: '#8B4513',
    lastMessage: 'Hey I think there are other alternatives we...',
    timestamp: new Date('2025-07-23T09:30:00'),
    media: ['/doc_invoice.png', '/doc_report.png', '/doc_scan.png'],
    members: [users[0], users[1], users[2], users[3], users[4], users[5]],
    messages: [
      {
        id: 'm1',
        userId: '1',
        content: 'Thank you for always being so positive!',
        timestamp: new Date('2025-07-23T09:30:00'),
        type: 'text',
      },
      {
        id: 'm2',
        userId: '1',
        content: 'I will push Krystal to give us a few more days. That shouldn\'t be a problem.',
        timestamp: new Date('2025-07-23T09:32:00'),
        type: 'text',
      },
      {
        id: 'm3',
        userId: '1',
        content: '',
        timestamp: new Date('2025-07-23T09:33:00'),
        type: 'image',
        fileUrl: '/doc_report.png',
      },
      {
        id: 'm4',
        userId: '1',
        content: 'I will push Krystal to give us a few more days. That shouldn\'t be a problem.',
        timestamp: new Date('2025-07-23T11:03:00'),
        type: 'text',
      },
      {
        id: 'm5',
        userId: '1',
        content: '',
        timestamp: new Date('2025-07-23T11:03:00'),
        type: 'image',
        fileUrl: '/doc_invoice.png',
      },
    ],
  },
  {
    id: 'g2',
    name: 'IT',
    participants: 8,
    color: '#4169E1',
    media: [],
    members: [users[0], users[2], users[4]],
    messages: [],
  },
  {
    id: 'g3',
    name: 'Product',
    participants: 11,
    color: '#DC143C',
    media: [],
    members: [users[1], users[3], users[5]],
    messages: [],
  },
  {
    id: 'g4',
    name: 'Development',
    participants: 15,
    color: '#8B4513',
    media: [],
    members: [users[0], users[1], users[2]],
    messages: [],
  },
  {
    id: 'g5',
    name: 'Dev Ops',
    participants: 12,
    color: '#DC143C',
    media: [],
    members: [users[3], users[4], users[5]],
    messages: [],
  },
  {
    id: 'g6',
    name: 'Sales',
    participants: 9,
    color: '#FF1493',
    media: [],
    members: [users[0], users[2], users[4]],
    messages: [],
  },
  {
    id: 'g7',
    name: 'Management',
    participants: 11,
    color: '#9370DB',
    media: [],
    members: [users[1], users[3], users[5]],
    messages: [],
  },
];

export const chats: Chat[] = [
  {
    id: 'c1',
    userId: '1',
    lastMessage: 'You I will just Krystal to give us a few m...',
    timestamp: new Date('2025-07-23T13:46:00'),
    unread: true,
    messages: [
      {
        id: 'm1',
        userId: '1',
        content: 'Hey, how are you doing?',
        timestamp: new Date('2025-07-23T13:40:00'),
        type: 'text',
      },
      {
        id: 'm2',
        userId: '1',
        content: 'You I will just Krystal to give us a few more days',
        timestamp: new Date('2025-07-23T13:46:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c2',
    userId: '2',
    lastMessage: 'Sai: Krystal Now is not weekend',
    timestamp: new Date('2025-07-23T13:48:00'),
    unread: false,
    messages: [
      {
        id: 'm2-1',
        userId: '2',
        content: 'Hey, did you get a chance to look at the proposal?',
        timestamp: new Date('2025-07-23T09:00:00'),
        type: 'text',
      },
      {
        id: 'm2-2',
        userId: 'me',
        content: 'Yes, just finished reviewing it. Looks solid.',
        timestamp: new Date('2025-07-23T09:15:00'),
        type: 'text',
      },
      {
        id: 'm2-3',
        userId: '2',
        content: 'Awesome! Any changes needed?',
        timestamp: new Date('2025-07-23T09:20:00'),
        type: 'text',
      },
      {
        id: 'm2-4',
        userId: 'me',
        content: 'Just a few minor tweaks in the budget section. I will send them over.',
        timestamp: new Date('2025-07-23T09:22:00'),
        type: 'text',
      },
      {
        id: 'm2-5',
        userId: '2',
        content: 'Sai: Krystal Now is not weekend',
        timestamp: new Date('2025-07-23T13:48:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c3',
    userId: '3',
    lastMessage: 'Haven\'t checked available times yet',
    timestamp: new Date('2025-07-23T13:49:00'),
    unread: false,
    messages: [
      {
        id: 'm3-1',
        userId: 'me',
        content: 'Are you free for a quick call?',
        timestamp: new Date('2025-07-23T10:00:00'),
        type: 'text',
      },
      {
        id: 'm3-2',
        userId: '3',
        content: 'In a meeting right now. Can we do 11?',
        timestamp: new Date('2025-07-23T10:05:00'),
        type: 'text',
      },
      {
        id: 'm3-3',
        userId: 'me',
        content: 'Sure, 11 works.',
        timestamp: new Date('2025-07-23T10:06:00'),
        type: 'text',
      },
      {
        id: 'm3-4',
        userId: '3',
        content: 'Haven\'t checked available times yet',
        timestamp: new Date('2025-07-23T13:49:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c4',
    userId: '4',
    lastMessage: 'Good morning!',
    timestamp: new Date('2025-07-23T13:34:00'),
    unread: false,
    messages: [],
  },
  {
    id: 'c5',
    userId: '5',
    lastMessage: 'Sai: Krystal Now is not weekend',
    timestamp: new Date('2025-07-23T13:48:00'),
    unread: false,
    messages: [],
  },
  {
    id: 'c6',
    userId: '6',
    lastMessage: 'Sai: Krystal Now is not weekend',
    timestamp: new Date('2025-07-23T13:30:00'),
    unread: false,
    messages: [],
  },
  {
    id: 'c7',
    userId: '7',
    lastMessage: 'Can you send me the presentation file?',
    timestamp: new Date('2025-07-23T12:15:00'),
    unread: true,
    messages: [
      {
        id: 'm7-1',
        userId: 'me',
        content: 'I shared the draft with you yesterday.',
        timestamp: new Date('2025-07-23T12:10:00'),
        type: 'text',
      },
      {
        id: 'm7-2',
        userId: '7',
        content: 'Can you send me the presentation file? I cant find it.',
        timestamp: new Date('2025-07-23T12:15:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c8',
    userId: '8',
    lastMessage: 'Meeting rescheduled to 3 PM',
    timestamp: new Date('2025-07-23T11:45:00'),
    unread: false,
    messages: [
      {
        id: 'm8-1',
        userId: '8',
        content: 'Are we still on for 2 PM?',
        timestamp: new Date('2025-07-23T11:40:00'),
        type: 'text',
      },
      {
        id: 'm8-2',
        userId: 'me',
        content: 'No, looking like it will be pushed back.',
        timestamp: new Date('2025-07-23T11:42:00'),
        type: 'text',
      },
      {
        id: 'm8-3',
        userId: '8',
        content: 'Meeting rescheduled to 3 PM',
        timestamp: new Date('2025-07-23T11:45:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c9',
    userId: '9',
    lastMessage: 'Thanks!',
    timestamp: new Date('2025-07-23T10:30:00'),
    unread: false,
    messages: [
      {
        id: 'm9-1',
        userId: '9',
        content: 'I finished the review.',
        timestamp: new Date('2025-07-23T10:25:00'),
        type: 'text',
      },
      {
        id: 'm9-2',
        userId: 'me',
        content: 'Great, thanks!',
        timestamp: new Date('2025-07-23T10:30:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c10',
    userId: '10',
    lastMessage: 'Did you see the new designs?',
    timestamp: new Date('2025-07-23T09:15:00'),
    unread: true,
    messages: [
      {
        id: 'm10-1',
        userId: '10',
        content: 'Did you see the new designs?',
        timestamp: new Date('2025-07-23T09:15:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c11',
    userId: '11',
    lastMessage: 'Please approve the budget.',
    timestamp: new Date('2025-07-22T16:50:00'),
    unread: false,
    messages: [
      {
        id: 'm11-1',
        userId: 'me',
        content: 'I will take a look tonight.',
        timestamp: new Date('2025-07-22T16:45:00'),
        type: 'text',
      },
      {
        id: 'm11-2',
        userId: '11',
        content: 'Please approve the budget.',
        timestamp: new Date('2025-07-22T16:50:00'),
        type: 'text',
      },
    ],
  },
  {
    id: 'c12',
    userId: '12',
    lastMessage: 'Sounds good.',
    timestamp: new Date('2025-07-22T14:20:00'),
    unread: false,
    messages: [
      {
        id: 'm12-1',
        userId: '12',
        content: 'Lunch at 1?',
        timestamp: new Date('2025-07-22T13:00:00'),
        type: 'text',
      },
      {
        id: 'm12-2',
        userId: 'me',
        content: 'Sounds good.',
        timestamp: new Date('2025-07-22T14:20:00'),
        type: 'text',
      },
    ],
  },
];

export const contacts: User[] = users;