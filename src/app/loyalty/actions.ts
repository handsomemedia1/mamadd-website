"use server";

import { prisma } from "@/lib/db";

export interface LoyaltyBalance {
    name: string;
    referralCode: string;
    points: number;
    history: { id: string; description: string; points: number }[];
}

export interface LookupState {
    balance?: LoyaltyBalance;
    error?: boolean;
}

const lastDigits = (value: string) => value.replace(/\D/g, "").slice(-8);

/**
 * Shows a balance only when email AND phone number belong to the same account.
 * "No such account" and "wrong phone" get the same answer, so nobody can test who is a customer.
 */
export async function lookupBalance(_prev: LookupState, formData: FormData): Promise<LookupState> {
    const email = String(formData.get("email") ?? "").trim();
    const phone = lastDigits(String(formData.get("phone") ?? ""));
    if (!email || phone.length < 8) return { error: true };

    try {
        const customer = await prisma.customer.findFirst({
            where: { email: { equals: email, mode: "insensitive" } },
            include: { pointHistory: { orderBy: { createdAt: "desc" }, take: 10 } },
        });
        const numbers = [customer?.phone, customer?.whatsappNumber]
            .filter((n): n is string => Boolean(n))
            .map(lastDigits);
        if (!customer || !numbers.includes(phone)) return { error: true };

        return {
            balance: {
                name: customer.name,
                referralCode: customer.referralCode,
                points: customer.points,
                // Referral lines hold a friend's name; the customer only needs to know what the points were for.
                history: customer.pointHistory.map((tx) => ({
                    id: tx.id,
                    points: tx.points,
                    description: tx.type === "referral_bonus" ? "Referral bonus" : tx.description,
                })),
            },
        };
    } catch {
        return { error: true };
    }
}
