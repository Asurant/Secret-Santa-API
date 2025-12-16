import { db } from "./index"
import { secretSanta } from "./schema"
import { eq, desc} from "drizzle-orm"
export function listSantas(){
    return db.select().from(secretSanta).orderBy(desc(secretSanta.id)).all()
}

export function createSanta(recipient: string, item: string, cost: number){
    const res = db.insert(secretSanta).values({recipient, item, cost}).run()
    return {id: res.lastInsertRowid}
}

export function deleteSanta(id: number){
    const res = db.delete(secretSanta).where(eq(secretSanta.id, id)).run()
    return {changes: res.changes}
}