"""Economics of the learning adventure (final assessment, 3 December 2026).

Every input below is an assumption or an estimate made without quotes, except
where a comment names a source. The earlier model.py is kept unchanged as the
record of the garden-game economics.

Run: python3 model_v3.py   (writes model_v3_out.json and economics-v3.csv)
"""
import csv, json, math

# ---- price and what the business keeps on one sale ----
PRICE = 19.99            # one-off unlock of the full game, including VAT
VAT, STORE_FEE, REFUNDS = 0.20, 0.15, 0.04   # store fee: small-business rate
NET = PRICE / (1 + VAT) * (1 - STORE_FEE) * (1 - REFUNDS)

NLW = 12.71              # UK National Living Wage from April 2026 (GOV.UK)
COMMERCIAL_RATE = 45.0   # assumed hourly value of a contract Unity developer
CONTINGENCY = 0.20
Y2_GROWTH = 1.3

# ---- cost lines in pounds, before contingency: (vertical slice, rest of full release) ----
SCENARIOS = {
    "Lean: founder leads the build": {
        "costs": {
            "Implementation lead (contract)":      (0, 0),
            "3D artist and animator":              (8 * 250, 35 * 250),
            "Licensed assets":                     (800, 2500),
            "Voices, sound and recording":         (0, 3000),
            "Religious reviewer and reciter":      (600, 2400),
            "Independent technical and child-experience review": (800, 2400),
            "Legal, privacy and trademark":        (0, 3500),
            "Test devices and QA":                 (600, 1200),
            "Tools and AI subscriptions":          (3 * 200, 15 * 200),
            "Store and developer accounts":        (100, 200),
            "Playtest thank-yous":                 (200, 600),
            "Launch marketing":                    (0, 3000),
            "Second language (German)":            (0, 0),
        },
        "founder_hours": 2400, "running_per_year": 6000, "acquisition_per_year": 0,
        "installs_y1": 12000, "unlock_rate": 0.04,
    },
    "Expected: contract lead, founder supports": {
        "costs": {
            "Implementation lead (contract)":      (45 * 260, 160 * 260),
            "3D artist and animator":              (12 * 250, 50 * 250),
            "Licensed assets":                     (1000, 3000),
            "Voices, sound and recording":         (0, 5000),
            "Religious reviewer and reciter":      (800, 3200),
            "Independent technical and child-experience review": (1000, 3200),
            "Legal, privacy and trademark":        (0, 4500),
            "Test devices and QA":                 (800, 2500),
            "Tools and AI subscriptions":          (3 * 200, 15 * 200),
            "Store and developer accounts":        (100, 200),
            "Playtest thank-yous":                 (300, 1000),
            "Launch marketing":                    (0, 8000),
            "Second language (German)":            (0, 0),
        },
        "founder_hours": 800, "running_per_year": 20000, "acquisition_per_year": 12000,
        "installs_y1": 40000, "unlock_rate": 0.04,
    },
    "Ambitious: UK-rate team, five markets": {
        "costs": {
            "Implementation lead (contract)":      (50 * 400, 190 * 400),
            "3D artist and animator":              (20 * 300, 130 * 300),
            "Licensed assets":                     (1500, 5000),
            "Voices, sound and recording":         (0, 15000),
            "Religious reviewer and reciter":      (1500, 8500),
            "Independent technical and child-experience review": (2000, 0),
            "Legal, privacy and trademark":        (0, 9000),
            "Test devices and QA":                 (1500, 10000),
            "Tools and AI subscriptions":          (3 * 300, 5000),
            "Store and developer accounts":        (100, 200),
            "Playtest thank-yous":                 (500, 3000),
            "Launch marketing":                    (0, 35000),
            "Second language (German)":            (0, 15000),
        },
        "founder_hours": 900, "running_per_year": 60000, "acquisition_per_year": 60000,
        "installs_y1": 150000, "unlock_rate": 0.04,
    },
}

def evaluate(sc, price_net=NET, unlock=None, install_mult=1.0):
    unlock = sc["unlock_rate"] if unlock is None else unlock
    slice_cash = sum(a for a, _ in sc["costs"].values()) * (1 + CONTINGENCY)
    rest_cash = sum(b for _, b in sc["costs"].values()) * (1 + CONTINGENCY)
    build = slice_cash + rest_cash
    installs = sc["installs_y1"] * install_mult * (1 + Y2_GROWTH)
    units = installs * unlock
    revenue = units * price_net
    after_launch = 2 * (sc["running_per_year"] + sc["acquisition_per_year"])
    need = build + after_launch
    return {
        "slice_cash": slice_cash, "rest_cash": rest_cash, "build_cash": build,
        "founder_hours": sc["founder_hours"],
        "founder_at_minimum_wage": sc["founder_hours"] * NLW,
        "founder_at_commercial_rate": sc["founder_hours"] * COMMERCIAL_RATE,
        "installs_2y": installs, "units_2y": units, "net_revenue_2y": revenue,
        "costs_after_launch_2y": after_launch,
        "cash_position_after_2y": revenue - need,
        "units_to_repay_build": math.ceil(build / price_net),
        "units_to_cover_everything_2y": math.ceil(need / price_net),
        "unlock_rate_to_break_even_2y": need / price_net / installs,
    }

results = {name: evaluate(sc) for name, sc in SCENARIOS.items()}

# ---- sensitivities on the lean case ----
lean = SCENARIOS["Lean: founder leads the build"]
net_2499 = 24.99 / (1 + VAT) * (1 - STORE_FEE) * (1 - REFUNDS)
sensitivity = {
    "Lean, as modelled": evaluate(lean),
    "Lean, unlock rate 8%": evaluate(lean, unlock=0.08),
    "Lean, unlock rate 2%": evaluate(lean, unlock=0.02),
    "Lean, installs doubled": evaluate(lean, install_mult=2),
    "Lean, price 24.99": evaluate(lean, price_net=net_2499),
}

# ---- other purchase models, per customer ----
SUB_YEAR = 39.99
sub_net = SUB_YEAR / (1 + VAT) * (1 - STORE_FEE) * (1 - REFUNDS)
RENEWAL = 0.28          # share of yearly subscribers kept after a year (RevenueCat 2026, earlier brief)
lean_cost_per_new_island = results["Lean: founder leads the build"]["rest_cash"] / 7
other = {
    "one_off_net_per_sale": NET,
    "subscription_net_per_year": sub_net,
    "subscription_two_year_value": sub_net * (1 + RENEWAL),
    "lean_cash_per_new_island": lean_cost_per_new_island,
    "subscribers_to_fund_six_islands_a_year": math.ceil(6 * lean_cost_per_new_island / sub_net),
    "school_licence_net_per_site_year": 120 / (1 + VAT) * 0.97,   # sold directly, 3% card fee
}

if __name__ == "__main__":
    print(f"Net kept on a £{PRICE} sale: £{NET:.2f}")
    keys = list(next(iter(results.values())).keys())
    for group in (results, sensitivity):
        print()
        for k in keys:
            print(f"{k:34s}" + "".join(f"{v[k]:>16,.2f}" if isinstance(v[k], float) and v[k] < 1 else f"{v[k]:>16,.0f}" for v in group.values()))
        print(" " * 34 + "".join(f"{n[:15]:>16s}" for n in group))
    print()
    for k, v in other.items():
        print(f"{k:44s}{v:>12,.2f}")
    json.dump({"net_per_sale": NET, "scenarios": results, "sensitivity": sensitivity, "other_models": other,
               "cost_lines": {n: s["costs"] for n, s in SCENARIOS.items()}}, open("model_v3_out.json", "w"), indent=1)
    with open("economics-v3.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["kind", "line"] + list(SCENARIOS))
        for line in next(iter(SCENARIOS.values()))["costs"]:
            w.writerow(["cost: slice + rest, before contingency", line] + [sum(s["costs"][line]) for s in SCENARIOS.values()])
        for k in keys:
            w.writerow(["result", k] + [round(results[n][k], 4) for n in SCENARIOS])
        for name, r in sensitivity.items():
            w.writerow(["sensitivity", name, round(r["units_2y"]), round(r["net_revenue_2y"]), round(r["cash_position_after_2y"])])
        for k, v in other.items():
            w.writerow(["other model", k, round(v, 2)])
