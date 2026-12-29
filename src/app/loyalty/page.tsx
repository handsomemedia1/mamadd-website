import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LoyaltyLookup from "@/components/LoyaltyLookup";

export const metadata: Metadata = pageMetadata(
    "/loyalty",
    "Loyalty Points: €5 Off From 50 Points | Mama DD's",
    "Earn 1 point for every €1 you spend at Mama DD's in Enschede. 50 points gives you €5 off. See every reward and check your balance."
);

export default function LoyaltyPage() {
    const tiers = [
        { pts: 50, reward: "€5 off your order", emoji: "🥉" },
        { pts: 100, reward: "€10 off your order", emoji: "🥈" },
        { pts: 200, reward: "€20 off your order", emoji: "🥇" },
        { pts: 500, reward: "€50 off your order", emoji: "👑" },
    ];

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div
                        className="clay-badge inline-flex items-center gap-2 mb-4 px-4 py-2"
                        style={{ background: "rgba(46,125,50,0.15)", color: "#4CAF50", border: "1px solid rgba(46,125,50,0.2)" }}
                    >
                        ⭐ Loyalty Programme
                    </div>
                    <h1
                        className="text-4xl font-bold mb-3"
                        style={{ fontFamily: "var(--font-heading)" }}
                    >
                        Points = <span style={{ color: "var(--color-primary-light)" }}>Free Food</span>
                    </h1>
                    <p style={{ color: "var(--color-text-muted)" }}>
                        Every euro you spend earns you points. Refer friends and earn even more!
                    </p>
                </div>

                {/* How to earn */}
                <div className="clay-card p-8 mb-8">
                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                        How to Earn Points
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { emoji: "🛍️", label: "Order food", pts: "1 point per €1 spent", color: "rgba(211,47,47,0.15)" },
                            { emoji: "🎁", label: "Sign up with a referral code", pts: "+100 pts bonus", color: "rgba(245,124,0,0.15)" },
                            { emoji: "🤝", label: "Refer a friend", pts: "+50 pts when they order €20+", color: "rgba(46,125,50,0.15)" },
                            { emoji: "🎉", label: "Special promotions", pts: "Bonus pts from time to time", color: "rgba(156,39,176,0.15)" },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="clay-card p-4 flex items-center gap-4"
                                style={{ background: item.color }}
                            >
                                <span className="text-3xl">{item.emoji}</span>
                                <div>
                                    <p className="font-semibold text-sm">{item.label}</p>
                                    <p className="text-xs font-bold" style={{ color: "#FF8A80" }}>
                                        {item.pts}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Referral info box */}
                    <div
                        className="clay-card p-4 mt-4 text-sm"
                        style={{ background: "rgba(46,125,50,0.12)", color: "#A5D6A7", border: "1px solid rgba(46,125,50,0.2)" }}
                    >
                        🤝 <strong>Referral Rule:</strong> Your friend must complete an order of at least <strong>€20</strong> before you receive your referral bonus points. So share your code and encourage them to order big!
                    </div>
                </div>

                {/* Reward tiers */}
                <div className="clay-card p-8 mb-8">
                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                        Redeem Your Points
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {tiers.map((tier) => (
                            <div
                                key={tier.pts}
                                className="clay-card p-5 flex items-center gap-4"
                            >
                                <span className="text-4xl">{tier.emoji}</span>
                                <div>
                                    <p className="font-bold text-lg" style={{ color: "var(--color-primary-light)" }}>
                                        {tier.pts.toLocaleString()} pts
                                    </p>
                                    <p className="font-semibold">{tier.reward}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div
                        className="clay-card p-4 mt-4 text-sm"
                        style={{ background: "rgba(245,124,0,0.12)", color: "#FFB74D", border: "1px solid rgba(245,124,0,0.2)" }}
                    >
                        💡 <strong>How to redeem:</strong> When ordering via WhatsApp or Email, mention your referral code and how many points
                        you want to use. Mama DD will apply the discount to your total!
                    </div>
                </div>

                <LoyaltyLookup tiers={tiers} />

                {/* Contact for support */}
                <div className="clay-card p-6 mt-8 text-center">
                    <h3 className="font-bold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                        Questions about your points?
                    </h3>
                    <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>
                        Reach out to us via WhatsApp, email, or phone!
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <a
                            href="https://wa.me/31612988455?text=Hi%20Mama%20DD%27s%2C%20I%20have%20a%20question%20about%20my%20loyalty%20points."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="clay-button clay-button-whatsapp text-sm px-5 py-2"
                        >
                            💬 WhatsApp
                        </a>
                        <a
                            href="mailto:ddoptimistic@gmail.com?subject=Loyalty%20Points%20Question"
                            className="clay-button clay-button-outline text-sm px-5 py-2"
                        >
                            ✉️ Email Us
                        </a>
                        <a
                            href="tel:+31612988455"
                            className="clay-button clay-button-outline text-sm px-5 py-2"
                        >
                            📞 Call Us
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
