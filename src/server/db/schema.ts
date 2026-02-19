import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const configTable = sqliteTable('config', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  label: text('label').notNull(),
  description: text('description').notNull(),
  value: text('value').notNull(),
});

export const inquiriesTable = sqliteTable('inquiries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  serviceType: text('service_type').notNull(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  address: text('address').notNull().default(''),
  detail: text('detail').notNull().default(''),
  status: text('status').notNull().default('new'),
  createdAt: text('created_at').notNull(),
});
