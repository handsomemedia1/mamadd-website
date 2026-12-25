"use client";

import { useActionState } from "react";
import Link from "next/link";
import { lookupBalance, type LookupState } from "@/app/loyalty/actions";

const inputStyle = {
    border: "2px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.08)",
    color: "var(--color-text)",
};
const initial: LookupState = {};

export default function LoyaltyLookup({ tiers }: { tiers: { pts: number; reward: string }[] }) {
    const [state, action, pending] = useActionState(lookupBalance, initial);
    const balance = state.balance;
    const next = balance && tiers.find((tier) => tier.pts > balance.points);

    return (
        <div className="clay-card p-8">
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Check Your Balance
            </h2>
            <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>
                We ask for both so that only you can see your points.
            </p>
            <form action={action} className="flex flex-col sm:flex-row gap-3 mb-6">
                <label className="flex-1">
                    <span className="block text-xs mb-1">Email address</span>
                    <input name="email" type="email" required autoComplete="email" className="w-full px-4 py-3 rounded-xl" style={inputStyle} />
                </label>
                <label className="flex-1">
                    <span className="block text-xs mb-1">Phone number</span>
                    <input name="phone" type="tel" required autoComplete="tel" className="w-full px-4 py-3 rounded-xl" style={inputStyle} />
                </label>
                <button type="submit" disabled={pending} className="clay-button clay-button-primary px-6 py-3 font-bold sm:self-end">
                    {pending ? "Checking…" : "Look Up"}
                </button>
            </form>

            <div aria-live="polite">
                {state.error && (
                    <p className="clay-card p-4 text-sm" style={{ background: "rgba(220,38,38,0.15)", color: "#EF9A9A" }}>
                        We couldn&apos;t find an account with that email and phone number together. Check both, or{" "}
                        <Link href="/register" className="underline">register here</Link>.
                    </p>
                )}
                {balance && (
                    <>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <p className="font-bold text-lg">{balance.name}</p>
                                <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                                    Referral code:{" "}
                                    <strong style={{ color: "var(--color-primary-light)" }}>{balance.referralCode}</strong>
                                </p>
                            </div>
                            <p className="text-3xl font-bold" style={{ color: "var(--color-primary-light)" }}>
                                {balance.points} <span className="text-xs font-normal">points</span>
                            </p>
                        </div>
                        {next && (
                            <p className="text-sm mb-4">
                                {next.pts - balance.points} more points for {next.reward}.
                            </p>
                        )}
                        <ul className="space-y-2">
                            {balance.history.map((tx) => (
                                <li key={tx.id} className="flex justify-between text-sm clay-card px-4 py-2">
                                    <span style={{ color: "var(--color-text-muted)" }}>{tx.description}</span>
                                    <strong>{tx.points > 0 ? `+${tx.points}` : tx.points} pts</strong>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}
