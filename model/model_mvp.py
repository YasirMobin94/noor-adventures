"""Economics of the launchable MVP of The Little Dhow (3 December 2026).

One island, sold as a free introduction plus a one-time unlock. Every cost is
an estimate made without quotes. Run: python3 model_mvp.py
"""
import json, math

VAT, STORE_FEE, REFUNDS = 0.20, 0.15, 0.04
def net(price): return price / (1 + VAT) * (1 - STORE_FEE) * (1 - REFUNDS)

CONTINGENCY = 0.20
COSTS = {   # pounds, before contingency
    "3D artist and animator, 18 days at 250": 4500,
    "Licensed art, animation and sound packs": 1200,
    "Voices: microphone and two performers": 720,
    "Religious reviewer and reciter, one batch of six": 800,
    "Independent Unity review, 2 days, and child-experience review, 1 day": 1200,
    "Privacy notice, terms and trademark": 1500,
    "Two test devices": 350,
    "Tools, build minutes and AI subscriptions, 6 months": 1200,
    "Google Play developer account": 20,
    "Family-test thank-yous, 12 families": 200,
    "Market test: creator posts, school cards, a small advert trial": 1000,
}
subtotal = sum(COSTS.values())
budget = subtotal * (1 + CONTINGENCY)
IOS_EXTRA = 500            # Apple account, a rented Mac or build minutes, extra testing
FOUNDER_HOURS = 300
NEXT_ISLAND_CASH = 5200    # lean cash for one more island, from model_v3.py

def wilson(k, n, z=1.645):  # 90% interval
    p = k / n; c = (p + z*z/(2*n)) / (1 + z*z/n)
    h = z * math.sqrt(p*(1-p)/n + z*z/(4*n*n)) / (1 + z*z/n)
    return c - h, c + h

out = {"budget_before_contingency": subtotal, "budget": budget, "budget_with_ios": budget + IOS_EXTRA * (1 + CONTINGENCY),
       "founder_hours": FOUNDER_HOURS, "prices": {}, "intervals": {}}
for price in (3.99, 4.99, 5.99, 6.99):
    n_ = net(price)
    out["prices"][price] = {"net": round(n_, 2), "buyers_to_repay_mvp": math.ceil(budget / n_),
                            "buyers_to_fund_next_island": math.ceil(NEXT_ISLAND_CASH / n_)}
for k, n in ((5, 50), (10, 100), (30, 300), (50, 500), (60, 500), (100, 1000), (18, 30), (20, 30)):
    lo, hi = wilson(k, n); out["intervals"][f"{k} of {n}"] = [round(lo, 3), round(hi, 3)]

if __name__ == "__main__":
    print(f"MVP cash budget: {subtotal:,.0f} + 20% = {budget:,.0f}; with iPhone and iPad: {out['budget_with_ios']:,.0f}")
    for p, r in out["prices"].items(): print(p, r)
    for k, v in out["intervals"].items(): print(k, v)
    json.dump(out, open("model_mvp_out.json", "w"), indent=1)
