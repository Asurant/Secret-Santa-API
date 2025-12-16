import {sqliteTable, integer, text} from "drizzle-orm/sqlite-core";

export const secretSanta = sqliteTable("secret_santa", {
    id: integer("id").primaryKey({autoIncrement: true}),
    recipient: text("recipient").notNull(),
    item: text("item").notNull(),
    cost: integer("cost").notNull(),
})