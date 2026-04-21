"""Regenerate bhoomi_dataset.xlsx from v2 markets.json with RERA + confidence."""
import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

with open('/home/claude/bhoomi/app/src/data/markets.json') as f:
    rows = json.load(f)
with open('/home/claude/bhoomi/app/src/data/sources.json') as f:
    sources = json.load(f)

HEADERS = [
    "id","tier","city","micro_market","state","lat","lng",
    "price_psf_inr","cagr_5y_pct",
    "infra_momentum","employment_diversity","comfort_index",
    "affordability_headroom","new_economy_catalyst",
    "historical_base_rate","credit_bubble_risk",
    "bhoomi_score","bhoomi_score_it_stress",
    "unsold_months","lapsed_pct","overall_confidence","confidence_band",
    "top_infra_1","top_infra_2","dominant_employer","catalyst_tag",
    "rera_note","notes"
]

wb = Workbook()
ws = wb.active
ws.title = "BHOOMI v2 Dataset"

for col, h in enumerate(HEADERS, 1):
    c = ws.cell(row=1, column=col, value=h)
    c.font = Font(name="Arial", bold=True, color="FFFFFF", size=11)
    c.fill = PatternFill("solid", start_color="2B1D12")
    c.alignment = Alignment(horizontal="center", vertical="center")

for ri, rec in enumerate(rows, 2):
    vals = [rec.get(h, "") for h in HEADERS]
    for ci, v in enumerate(vals, 1):
        cell = ws.cell(row=ri, column=ci, value=v)
        cell.font = Font(name="Arial", size=10)
    # BHOOMI live formula in col 17 (Q)
    ws.cell(row=ri, column=17, value=f"=ROUND(J{ri}*0.25+K{ri}*0.15+L{ri}*0.15+M{ri}*0.15+N{ri}*0.15+O{ri}*0.10-P{ri}*0.15,1)")

widths = {1:4,2:5,3:15,4:30,5:5,6:9,7:9,8:11,9:8,10:7,11:7,12:7,13:7,14:8,15:7,16:7,
          17:12,18:13,19:9,20:8,21:10,22:10,23:28,24:26,25:30,26:14,27:42,28:42}
for i,w in widths.items():
    ws.column_dimensions[get_column_letter(i)].width = w
ws.freeze_panes = "A2"

# Sources sheet
ws2 = wb.create_sheet("Sources")
ws2.append(["id","name","url","date"])
for c in range(1,5):
    cell = ws2.cell(row=1, column=c)
    cell.font = Font(bold=True, color="FFFFFF")
    cell.fill = PatternFill("solid", start_color="2B1D12")
for sid, s in sources.items():
    ws2.append([sid, s["name"], s["url"] or "", s["date"] or ""])
ws2.column_dimensions["A"].width = 22
ws2.column_dimensions["B"].width = 55
ws2.column_dimensions["C"].width = 65
ws2.column_dimensions["D"].width = 10

# Methodology sheet
ws3 = wb.create_sheet("Methodology")
meth = [
    ["BHARAT·BHOOMI v2 — Methodology"],
    [""],
    ["Scoring weights"],
    ["Infra Momentum", 0.25, "Metro/RRTS/expressway/airport within 10km, weighted by years-to-completion"],
    ["Employment Diversity", 0.15, "Share of GCC/mfg/DC/healthcare/education vs pure IT. IT>55% penalty"],
    ["Comfort Index", 0.15, "AQI (CPCB), commute (TomTom), water (CEEW), healthcare (NITI), green (FSI)"],
    ["Affordability Headroom", 0.15, "(city median income × 5.5) ÷ median psf × typical unit"],
    ["New Economy Catalyst", 0.15, "DC, Spiritual, Content, Offline Retail, Religious Corridor"],
    ["Historical Base Rate", 0.10, "5yr + 10yr CAGR vs city and national medians"],
    ["Credit Bubble Risk (−)", -0.15, "IT × loan-to-income × builder defaults + RERA lapsed %"],
    [""],
    ["Formula: bhoomi_score = 0.25*infra + 0.15*emp_div + 0.15*comfort + 0.15*afford + 0.15*catalyst + 0.10*base − 0.15*credit_risk"],
    [""],
    ["Confidence tiers (NEW in v2)"],
    ["measured",     "", "Value from a named public source (Knight Frank, NHB, CPCB, PIB, RERA)"],
    ["interpolated", "", "City-level value known, adjusted for micro-market"],
    ["estimated",    "", "Analyst judgment; flagged for next recalibration"],
    [""],
    ["Custom scenarios (NEW in v2)"],
    ["Presets: Base · IT −30% · AI super-cycle · Dharma boom · China+1 acceleration"],
    ["Six live dials: IT shock, DC boom, Spiritual boom, Mfg boom, Content boom, RBI rate move"],
    [""],
    ["RERA supply layer (NEW in v2)"],
    ["unsold_months: months of unsold inventory in catchment at current absorption pace"],
    ["lapsed_pct: share of RERA-registered projects in insolvency or lapsed status"],
    ["Most reliable for Maharashtra (MahaRERA public list) and Karnataka (ANAROCK-derived)"],
    [""],
    ["Sources registry"],
    [f"{len(sources)} named sources listed in the Sources sheet with URLs and access dates"],
    [""],
    ["Last calibrated", "April 2026"],
    ["Note", "Where precise published value not available, score is informed estimate flagged in confidence column. All scores 0-100."],
]
for ri, row in enumerate(meth,1):
    for ci, v in enumerate(row,1):
        c = ws3.cell(row=ri, column=ci, value=v)
        c.font = Font(name="Arial", bold=(ri in (1,3,14,19,23,28)), size=(14 if ri==1 else 10))
ws3.column_dimensions["A"].width = 30
ws3.column_dimensions["B"].width = 12
ws3.column_dimensions["C"].width = 85

wb.save('/home/claude/bhoomi/bhoomi_dataset_v2.xlsx')
print("Wrote bhoomi_dataset_v2.xlsx")
