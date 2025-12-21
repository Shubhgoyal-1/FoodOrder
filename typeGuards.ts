// lib/typeGuards.ts
import { User } from "@/type";

export function isUser(data: any): data is User {
    return (
        typeof data?.name === "string" &&
        typeof data?.email === "string" &&
        typeof data?.avatar === "string"
    );
}
