import { defineTable, text, timestamp, integer } from './tableFactory';

export const messages = defineTable('messages', {
  id: integer('id').primaryKey(),
  role: text('role').notNull(), // 'user' | 'assistant'
  content: text('content').notNull(),
  createdAt: timestamp('created_at'),
});
