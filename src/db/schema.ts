import {pgTable, timestamp, varchar, uuid, text } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    email: varchar("email", {length: 256}).unique().notNull(),
    hashedPassword: varchar("hashed_password").notNull().default("unset")
});

export const chirps = pgTable("chirps", {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
    body: text("body").notNull(),
    userId: uuid("userId").references(() => users.id, {onDelete: 'cascade'}).notNull(),
})

export type NewUser = typeof users.$inferInsert;
export type NewChirp = typeof chirps.$inferInsert;

export type User = typeof users.$inferSelect;
export type Chirp = typeof chirps.$inferSelect;

export type PublicUser = Omit<User, "hashedPassword">;

export function getPublicUser(user: User) : PublicUser
{
    const {hashedPassword: _ , ...publicUserFields } = user;
    return publicUserFields;
}