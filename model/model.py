# Noor Adventures (working title) - annual-level financial model, GBP.
# Every input is an ASSUMPTION unless marked. Mirrors the Sheets formulas 1:1.
import json
S = ["Conservative","Base","Optimistic","Base: weak retention","Base: costly acquisition","Base: four English markets","Base: lean build"]
def col(c,b,o,w=None,e=None,m=None,l=None):
    return [c,b,o, b if w is None else w, b if e is None else e, b if m is None else m, b if l is None else l]
I = {
 "price_annual": col(39.99,39.99,39.99),
 "price_monthly": col(5.99,5.99,5.99),
 "vat": col(0.20,0.20,0.20),
 "store_fee": col(0.15,0.15,0.15),
 "refunds": col(0.05,0.04,0.03),
 "annual_share": col(0.50,0.60,0.70),
 "annual_renewal": col(0.20,0.30,0.45, w=0.15),
 "monthly_churn": col(0.20,0.14,0.09, w=0.22),
 # channel A: madrasa and mosque partners
 "a_partners": col(20,60,150, m=210),
 "a_families": col(35,35,35),
 "a_install_share": col(0.08,0.15,0.25),
 "a_conv": col(0.05,0.10,0.20, e=0.06),
 "a_cost_partner": col(60,45,35, e=90),
 # channel B: parent creators
 "b_posts": col(6,15,30, m=52),
 "b_installs_post": col(100,250,500, e=125),
 "b_cost_post": col(300,250,250, e=250),
 "b_conv": col(0.025,0.04,0.06, e=0.024),
 # channel C: paid social
 "c_budget": col(5000,15000,30000, m=52500),
 "c_cpi": col(2.80,2.00,1.40, e=4.00),
 "c_conv": col(0.02,0.035,0.05, e=0.021),
 # channel D: organic, store search, word of mouth
 "d_installs_month": col(100,300,700, m=1050),
 "d_conv": col(0.02,0.04,0.06, e=0.024),
 "y2_growth": col(1.0,1.3,1.6),
 # costs
 "build": col(174000,135000,105000, l=45000),
 "opex": col(115000,88000,66000, m=105600, l=30000),
}
def add_scenario(name, **over):
    """A further scenario: base-case values unless overridden."""
    S.append(name)
    for k in I: I[k].append(over.get(k, I[k][1]))
# Five markets = UK, US, Canada, Australia, Germany. Volume is assumed at 4.5 times the UK base; nothing here is measured.
add_scenario("Five markets, 3D, lean build with Claude", a_partners=270, b_posts=68, c_budget=5000, d_installs_month=1350, build=65000, opex=42000)
add_scenario("Five markets, 3D, contractor build", a_partners=270, b_posts=68, c_budget=67500, d_installs_month=1350, build=240000, opex=130000)
# No hires and no paid marketing: a 2D web game built by Claude, released on the web first.
# Fee is an assumed 8% for a web checkout that also handles VAT; reach is the founder's own unpaid outreach.
add_scenario("Zero budget, 2D web game, no hires", store_fee=0.08, a_partners=20, a_cost_partner=0, b_posts=6, b_cost_post=0,
             c_budget=0, d_installs_month=150, build=300, opex=300)
def run(i):
    g = lambda k: I[k][i]
    net_a = g("price_annual")/(1+g("vat"))*(1-g("store_fee"))*(1-g("refunds"))
    net_m = g("price_monthly")/(1+g("vat"))*(1-g("store_fee"))*(1-g("refunds"))
    c = g("monthly_churn"); r = g("annual_renewal"); a = g("annual_share")
    L = min(24, 1/c)
    m1 = (1/c)*(1-((1-c)*(1-(1-c)**12))/(12*c))
    ltv_a = net_a*(1+r); ltv_m = net_m*L; ltv = a*ltv_a+(1-a)*ltv_m
    A_inst = g("a_partners")*g("a_families")*g("a_install_share"); A_pay = A_inst*g("a_conv"); A_cost = g("a_partners")*g("a_cost_partner")
    B_inst = g("b_posts")*g("b_installs_post"); B_pay = B_inst*g("b_conv"); B_cost = g("b_posts")*g("b_cost_post")
    C_inst = g("c_budget")/g("c_cpi"); C_pay = C_inst*g("c_conv"); C_cost = g("c_budget")
    D_inst = g("d_installs_month")*12; D_pay = D_inst*g("d_conv"); D_cost = 0
    N1 = A_pay+B_pay+C_pay+D_pay; acq1 = A_cost+B_cost+C_cost
    N2 = N1*g("y2_growth"); acq2 = acq1*g("y2_growth")
    per_new = a*net_a+(1-a)*net_m*m1
    rev1 = N1*per_new
    rev2 = N2*per_new + N1*a*r*net_a + N1*(1-a)*net_m*(L-m1)
    p1 = rev1-g("opex")-acq1; p2 = rev2-g("opex")-acq2
    cash_low = min(-g("build"), -g("build")+p1, -g("build")+p1+p2)
    per_active = a*net_a+(1-a)*net_m*12
    be = g("opex")/per_active
    active_end_y2 = N2*a + N1*a*r + (N2/12)*(1-a)*L
    return dict(net_annual=net_a, net_monthly=net_m, avg_months=L, in_year_months=m1, ltv_annual=ltv_a, ltv_monthly=ltv_m, ltv_blended=ltv,
      A_installs=A_inst,A_paying=A_pay,A_cost=A_cost,A_cac=(A_cost/A_pay if A_pay else 0),
      B_installs=B_inst,B_paying=B_pay,B_cost=B_cost,B_cac=(B_cost/B_pay if B_pay else 0),
      C_installs=C_inst,C_paying=C_pay,C_cost=C_cost,C_cac=(C_cost/C_pay if C_pay else 0),
      D_installs=D_inst,D_paying=D_pay,
      new_y1=N1, acq_y1=acq1, blended_cac=(acq1/N1 if N1 else 0), new_y2=N2, acq_y2=acq2,
      rev_y1=rev1, rev_y2=rev2, profit_y1=p1, profit_y2=p2, cum_end_y2=-g("build")+p1+p2, cash_required=-cash_low,
      rev_per_active_year=per_active, breakeven_active=be, active_end_y2=active_end_y2, breakeven_gap=be/active_end_y2)
R = [run(i) for i in range(len(S))]
keys = list(R[0].keys())
print(f"{'':24s}"+"".join(f"{s[:16]:>18s}" for s in S))
for k in keys:
    print(f"{k:24s}"+"".join(f"{R[i][k]:18,.2f}" for i in range(len(S))))
json.dump({"scenarios":S,"inputs":I,"results":R}, open("model_out.json","w"), indent=1)

# Also write a flat CSV of every input and result, one column per scenario.
import csv
with open("financial-model.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["kind", "line"] + S)
    for k, v in I.items(): w.writerow(["assumption", k] + v)
    for k in keys: w.writerow(["calculated", k] + [round(r[k], 4) for r in R])
