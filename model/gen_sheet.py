import json
cols = "BCDEFGH"
def allv(v): return [v]*7
inputs = {
 3:("Annual price, inc VAT", allv(39.99)),
 4:("Monthly price, inc VAT", allv(5.99)),
 5:("VAT rate", allv("20%")),
 6:("Store fee on ex-VAT price", allv("15%")),
 7:("Refund rate", ["4%","5%","3%","4%","4%","4%","4%"]),
 8:("Share of payers on the annual plan", ["60%","50%","70%","60%","60%","60%","60%"]),
 9:("Annual renewal rate", ["30%","20%","45%","15%","30%","30%","30%"]),
 10:("Monthly churn, monthly plan", ["14%","20%","9%","22%","14%","14%","14%"]),
 12:("Madrasa partners signed, year 1", [60,20,150,60,60,210,60]),
 13:("Families in the age band per partner", allv(35)),
 14:("Share of those families installing", ["15%","8%","25%","15%","15%","15%","15%"]),
 15:("Install to paid, madrasa", ["10%","5%","20%","10%","6%","10%","10%"]),
 16:("Cost per partner", [45,60,35,45,90,45,45]),
 17:("Creator posts, year 1", [15,6,30,15,15,52,15]),
 18:("Installs per post", [250,100,500,250,125,250,250]),
 19:("Cost per post", [250,300,250,250,250,250,250]),
 20:("Install to paid, creators", ["4%","2.5%","6%","4%","2.4%","4%","4%"]),
 21:("Paid social budget, year 1", [15000,5000,30000,15000,15000,52500,15000]),
 22:("Cost per install, paid social", [2,2.8,1.4,2,4,2,2]),
 23:("Install to paid, paid social", ["3.5%","2%","5%","3.5%","2.1%","3.5%","3.5%"]),
 24:("Organic installs per month", [300,100,700,300,300,1050,300]),
 25:("Install to paid, organic", ["4%","2%","6%","4%","2.4%","4%","4%"]),
 26:("Year 2 volume as a multiple of year 1", [1.3,1,1.6,1.3,1.3,1.3,1.3]),
 28:("Build cost before launch", [135000,174000,105000,135000,135000,135000,45000]),
 29:("Running cost per year", [88000,115000,66000,88000,88000,105600,30000]),
}
sections = {2:"PRICE AND RETENTION (assumptions)",11:"ACQUISITION (assumptions)",27:"COSTS (assumptions)",30:"UNIT ECONOMICS (calculated)",38:"PAYING FAMILIES AND COST PER FAMILY (calculated)",49:"TWO-YEAR RESULT (calculated)",56:"BREAK-EVEN (calculated)"}
formulas = {
 31:("Net received per annual payment","=X3/(1+X5)*(1-X6)*(1-X7)"),
 32:("Net received per monthly payment","=X4/(1+X5)*(1-X6)*(1-X7)"),
 33:("Average paid months, monthly plan","=MIN(24,1/X10)"),
 34:("Of which fall in the joining year","=(1/X10)*(1-((1-X10)*(1-(1-X10)^12))/(12*X10))"),
 35:("Two-year value of an annual payer","=X31*(1+X9)"),
 36:("Two-year value of a monthly payer","=X32*X33"),
 37:("Two-year value, blended","=X8*X35+(1-X8)*X36"),
 39:("Madrasa: new paying families","=X12*X13*X14*X15"),
 40:("Madrasa: cost per paying family","=X12*X16/X39"),
 41:("Creators: new paying families","=X17*X18*X20"),
 42:("Creators: cost per paying family","=X17*X19/X41"),
 43:("Paid social: new paying families","=X21/X22*X23"),
 44:("Paid social: cost per paying family","=X21/X43"),
 45:("Organic: new paying families","=X24*12*X25"),
 46:("New paying families, year 1","=X39+X41+X43+X45"),
 47:("Acquisition spend, year 1","=X12*X16+X17*X19+X21"),
 48:("Blended cost per paying family","=X47/X46"),
 50:("Net revenue, year 1","=X46*(X8*X31+(1-X8)*X32*X34)"),
 51:("Net revenue, year 2","=X46*X26*(X8*X31+(1-X8)*X32*X34)+X46*X8*X9*X31+X46*(1-X8)*X32*(X33-X34)"),
 52:("Profit, year 1","=X50-X29-X47"),
 53:("Profit, year 2","=X51-X29-X47*X26"),
 54:("Cash position, end of year 2","=-X28+X52+X53"),
 55:("Peak cash needed","=-MIN(-X28,-X28+X52,-X28+X52+X53)"),
 57:("Net revenue per active family per year","=X8*X31+(1-X8)*X32*12"),
 58:("Paying families needed to cover running costs","=X29/X57"),
 59:("Paying families active, end of year 2","=X46*X26*X8+X46*X8*X9+(X46*X26/12)*(1-X8)*X33"),
 60:("Needed divided by active","=X58/X59"),
}
rows=[]
for r in range(2,61):
    if r in sections: rows.append([sections[r]]+[None]*7)
    elif r in inputs: rows.append([inputs[r][0]]+inputs[r][1])
    else: rows.append([formulas[r][0]]+[formulas[r][1].replace("X",c) for c in cols])
edits=[{"kind":"writeCells","sheet":"Model","topLeft":"A2","rows":rows},
 {"kind":"formatCells","sheet":"Model","ranges":["B3:H4","B22:H22","B31:H32","B35:H37","B40:H40","B42:H42","B44:H44","B48:H48","B57:H57"],"format":{"numberFormat":{"pattern":"#,##0.00"}}},
 {"kind":"formatCells","sheet":"Model","ranges":["B12:H13","B16:H19","B21:H21","B24:H24","B28:H29","B39:H39","B41:H41","B43:H43","B45:H47","B50:H55","B58:H59"],"format":{"numberFormat":{"pattern":"#,##0"}}},
 {"kind":"formatCells","sheet":"Model","ranges":["B26:H26","B33:H34","B60:H60"],"format":{"numberFormat":{"pattern":"0.0"}}},
 {"kind":"formatCells","sheet":"Model","ranges":["A2","A11","A27","A30","A38","A49","A56"],"format":{"font":{"bold":True}}},
 {"kind":"fitColumns","sheet":"Model","columns":"B:H"}]
print(json.dumps({"kind":"applyEdits","base":2,"edits":edits},separators=(",",":")))
