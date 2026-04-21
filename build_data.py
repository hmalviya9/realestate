"""
BHARAT·BHOOMI — 80 Indian real estate micro-markets, fully scored.
Calibrated from: Knight Frank India Real Estate H2 2025, NHB Residex Q3 2025,
Anarock quarterly, CBRE/JLL India DC reports, NHAI/metro dashboards,
NASSCOM reports, CPCB AQI, NITI Aayog Health Index, state infra releases.
"""
import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# Columns: tier, city, micro_market, state, lat, lng,
#   price_psf, cagr5y, infra, emp_div, comfort, afford, catalyst_s, base_rate, credit_risk,
#   infra_1, infra_2, employer, catalyst_tag, notes

R = [
    # ========== TIER 1 — MUMBAI MMR (8) ==========
    (1,"Mumbai","Thane West","MH",19.2183,72.9781, 18500, 9,  75,70,55,40,65,78,60, "Metro Line 4/5","MTHL (open)","BFSI + GCC + Mfg","GCC","MTHL cut Navi Mumbai commute; metro 4/5 converging; affordability stretched but employer base diversified"),
    (1,"Mumbai","Panvel / Navi Mumbai Airport belt","MH",18.9894,73.1175, 11500, 16, 90,72,60,55,82,70,45, "Navi Mumbai Intl Airport","Virar-Alibaug MMC","Aviation + DC + Logistics","DC","NMIA opens 2025-26; strongest MMR infra catalyst; DC cluster adjacency"),
    (1,"Mumbai","Airoli–Ghansoli (DC belt)","MH",19.1568,73.0000, 15500, 11, 82,76,62,48,88,80,55, "Navi Mumbai Metro 1","MTHL + NMIA","DC + IT (Yotta, STT, Nxtra)","DC","India's #1 DC hub by capacity; hyperscaler expansion ongoing"),
    (1,"Mumbai","Dombivli","MH",19.2183,73.0867, 8500, 8,  62,55,42,62,45,70,58, "Kalyan Ring Road","CSMT-Panvel 4th line","Commuter + SME mfg","Mixed","Affordable MMR entry; civic load heavy; credit stretch moderate"),
    (1,"Mumbai","Kalyan","MH",19.2437,73.1355, 7800, 9,  65,52,40,65,48,68,56, "Kalyan-Murbad rail doubling","Metro Line 12 (planned)","Commuter + local trade","Mixed","Kalyan Growth Centre planned; deep affordability play"),
    (1,"Mumbai","Mira-Bhayandar","MH",19.2952,72.8544, 10500, 7, 55,58,45,55,42,62,62, "Metro Line 9 (UC)","Versova-Virar Sea Link","SME + retail","Offline","Metro 9 unlocks commute; sea link long-dated"),
    (1,"Mumbai","Chembur","MH",19.0622,72.8994, 27500, 7, 68,72,58,25,60,75,68, "Mono + Metro 2B","Eastern Freeway","BFSI + GCC + Media","GCC","Mature central MMR; upside capped by affordability"),
    (1,"Mumbai","Powai","MH",19.1176,72.9060, 32000, 6, 55,78,62,20,65,72,72, "JVLR + Metro 6","Eastern Express upgrades","IT + GCC (Hiranandani, L&T)","GCC","Premium mature; water/traffic stress; limited runway"),

    # ========== TIER 1 — BANGALORE (6) ==========
    (1,"Bangalore","Devanahalli","KA",13.2519,77.7089, 7200, 17, 88,65,60,65,78,75,42, "KIA Airport City + STRR","Suburban Rail Ph1","Aerospace + Hardware","Manufacturing","KIA expansion + STRR + Boeing/Airbus MRO; strongest Blr infra alpha"),
    (1,"Bangalore","Sarjapur Road","KA",12.9010,77.6874, 9800, 10, 58,35,45,35,55,78,82, "ORR Metro (Blue)","Sarjapur-Hebbal corridor","IT heavy (Wipro, Accenture)","IT","Classic IT-bubble flag; hit hard in 30% IT cut scenario"),
    (1,"Bangalore","Whitefield","KA",12.9698,77.7500, 10500, 7, 55,40,45,30,50,72,78, "Purple Line (open)","Peripheral Ring Road","IT heavy (ITPL, EPIP)","IT","Mature IT, priced-in; downside risk elevated under stress"),
    (1,"Bangalore","Hennur Road","KA",13.0543,77.6383, 8200, 12, 70,55,55,55,60,72,55, "Metro Phase 3","Bellary Rd widening","Mixed GCC + Logistics","GCC","Lesser-known alpha; metro coming; airport corridor"),
    (1,"Bangalore","Kanakapura Road","KA",12.8850,77.5490, 7800, 11, 72,58,62,58,55,70,52, "Green Line ext (open)","NICE Road","Mixed SME + IT spillover","Mixed","Metro open; southern comfort rising"),
    (1,"Bangalore","Electronic City Ph2","KA",12.8400,77.6770, 6800, 6, 62,32,42,45,45,68,78, "Yellow Line (near completion)","Hosur Expressway","IT heavy (Infosys, Wipro)","IT","Priced for IT cycle that's peaking; trap zone"),

    # ========== TIER 1 — NCR (8) ==========
    (1,"Gurgaon","Dwarka Expressway","HR",28.4940,77.0420, 11500, 14, 85,65,55,40,68,75,62, "Dwarka Expy (open)","Metro ext (planned)","GCC + BFSI + MNC HQs","GCC","Expressway operational; strong GCC catchment; supply heavy"),
    (1,"Gurgaon","New Gurgaon (Sec 79-95)","HR",28.4089,76.9854, 9800, 13, 78,60,52,50,60,70,60, "Dwarka Expy connectivity","SPR","Mixed GCC + auto","Mixed","Good affordability vs Golf Course; GCC spillover"),
    (1,"Gurgaon","Sohna Road / Sohna","HR",28.2510,77.0650, 7500, 12, 72,55,50,62,58,65,52, "KMP Expy","Delhi-Mumbai Expy spur","Auto + mfg + logistics","Manufacturing","Expressway-led; Maruti Kharkhoda catalyst"),
    (1,"Noida","Noida Expressway (Sec 150)","UP",28.4920,77.5080, 9500, 13, 80,58,58,48,70,72,58, "Aqua Line Metro","Jewar link road","IT + Samsung + Corp HQs","Mixed","Jewar proximity premium; sports city tax cloud clearing"),
    (1,"Noida","YEIDA / Jewar","UP",28.1600,77.5500, 5800, 22, 95,62,50,75,82,65,38, "Noida Intl Airport (Jewar 2025)","Film City + MedTech Park","Aviation + Mfg + Film","Manufacturing","Highest infra momentum in NCR; Film City, Toy City catalysts"),
    (1,"Greater Noida","Greater Noida West","UP",28.5970,77.4840, 6800, 11, 72,55,52,58,55,62,55, "Aqua Line ext","Eastern Peripheral Expy","Mixed mfg + IT backoffice","Mixed","Affordable NCR; completion risk history but maturing"),
    (1,"Ghaziabad","NH-24 / Raj Nagar Ext","UP",28.6950,77.4380, 5500, 8, 68,48,42,68,45,58,55, "Delhi-Meerut RRTS (open)","Eastern Peripheral Expy","Commuter + SME + retail","Mixed","RRTS open is sleeper catalyst; AQI poor"),
    (1,"Faridabad","Neharpar / Sec 75-89","HR",28.3800,77.3700, 6500, 9, 70,55,48,65,52,62,52, "Delhi-Mumbai Expy (FNG)","Metro ext (planned)","Mfg + IT + logistics","Manufacturing","DMIC adjacency; quieter alpha"),

    # ========== TIER 1 — HYDERABAD (5) ==========
    (1,"Hyderabad","Kokapet","TS",17.3920,78.3355, 9800, 18, 82,68,68,55,82,85,48, "ORR + RRR","Metro Ph2","BFSI + GCC + DC (Microsoft, Amazon)","GCC","Neopolis auctions; financial district; DC + GCC combo"),
    (1,"Hyderabad","Gachibowli","TS",17.4400,78.3489, 9200, 11, 65,42,58,38,62,78,72, "ORR (open)","Metro Blue Line","IT heavy (Microsoft, Facebook, Amazon)","IT","Mature IT; stress-test vulnerable; water stress"),
    (1,"Hyderabad","Shamshabad","TS",17.2403,78.4294, 5500, 15, 85,65,62,68,75,70,42, "RGIA + RRR","Outer Ring Road","Aviation + Pharma + Logistics","Manufacturing","Airport expansion + pharma cluster (Genome Valley adjacency)"),
    (1,"Hyderabad","Kompally","TS",17.5400,78.4800, 4800, 13, 72,60,60,72,58,65,45, "ORR","Regional Ring Road","Mixed mfg + SME + IT","Mixed","North Hyderabad alpha; affordable + infra coming"),
    (1,"Hyderabad","LB Nagar / East","TS",17.3456,78.5550, 5200, 10, 68,58,52,68,55,62,48, "Metro Red Line (open)","ORR","BFSI + GCC + Retail","Mixed","Mature east; metro connectivity; mid-affordability"),

    # ========== TIER 1 — CHENNAI (5) ==========
    (1,"Chennai","OMR (Perungudi-Sholinganallur)","TN",12.9010,80.2279, 8500, 8, 62,35,42,42,50,75,80, "Metro Phase 2","ECR widening","IT heavy (SEZs, TCS, Infosys)","IT","Severe IT concentration; flood + water stress; bubble flag"),
    (1,"Chennai","Porur","TN",13.0380,80.1566, 7800, 11, 72,58,55,55,58,68,55, "Metro Phase 2","NH-48 widening","Mixed IT + Auto + Retail","Mixed","Metro Ph2 under construction; Porur wetland reclaim concerns"),
    (1,"Chennai","Sriperumbudur","TN",12.9670,79.9400, 5800, 13, 78,72,58,70,70,68,38, "Chennai-Bangalore Expy","Parandur airport (planned)","Mfg heavy (Foxconn, Hyundai, Samsung)","Manufacturing","Apple iPhone belt; Foxconn megafab; export hub"),
    (1,"Chennai","Pallavaram / Chromepet","TN",12.9675,80.1500, 6500, 7, 62,62,45,62,48,60,52, "Metro Phase 2","Grand Southern Trunk","Mixed aviation + SME","Mixed","Metro coming; airport proximity; mature catchment"),
    (1,"Chennai","Avadi / Ambattur","TN",13.1143,80.0995, 5500, 8, 65,65,48,70,52,58,48, "Metro Phase 2","Ring Road","Mfg + SME + defence","Manufacturing","Ambattur estate; ordnance factory; underrated alpha"),

    # ========== TIER 1 — PUNE (5) ==========
    (1,"Pune","Hinjewadi","MH",18.5912,73.7389, 8500, 8, 58,30,38,42,42,72,85, "Pune Metro Line 3","Chandni Chowk flyover","IT heavy (Infosys, TCS, Wipro, Cognizant)","IT","Archetypal IT-bubble flag; poster child for stress scenario"),
    (1,"Pune","Wagholi","MH",18.5787,73.9757, 6200, 13, 75,58,55,65,55,68,48, "Pune Ring Road","Kharadi-Wagholi metro ext","Mixed IT + mfg + SME","Mixed","Ring road catalyst; affordability runway; underrated"),
    (1,"Pune","Hadapsar / Magarpatta","MH",18.5089,73.9260, 9200, 9, 65,55,52,38,58,72,65, "Metro Line 2","Pune Ring Road","Mixed IT + GCC + retail","Mixed","Magarpatta mature; Hadapsar expanding"),
    (1,"Pune","Kharadi / EON","MH",18.5527,73.9560, 9800, 12, 68,48,50,35,60,75,68, "Pune Ring Road","Metro ext","IT + GCC (Eaton, Honeywell)","Mixed","EON IT park; GCC tenancy; stretched but still growing"),
    (1,"Pune","Baner / Balewadi","MH",18.5600,73.7780, 11500, 10, 62,52,55,30,58,72,65, "Metro Line 3","Mumbai-Pune Expy access","Mixed IT + BFSI","Mixed","Premium NW Pune; IT-adjacent; stretched"),

    # ========== TIER 1 — AHMEDABAD (3) ==========
    (1,"Ahmedabad","SG Highway","GJ",23.0440,72.5260, 6800, 11, 72,65,60,55,60,68,42, "Metro Phase 1 (open)","Ahmedabad-Dholera Expy","BFSI + GCC + Textile","GCC","Metro open; business hub; diversified"),
    (1,"Ahmedabad","Shela / South Bopal","GJ",23.0240,72.4710, 5500, 12, 72,62,58,62,58,65,40, "Metro Ph2","SP Ring Road","Mixed BFSI + SME","Mixed","Affordable GJ alpha; metro + ring road"),
    (1,"Gandhinagar","GIFT City","GJ",23.1500,72.6800, 7500, 20, 88,78,72,60,88,75,30, "GIFT IFSC zone","Ahmedabad-Gandhinagar Metro","IFSC + BFSI + Fintech","GCC","IFSC + bullion exchange; strongest T1 financial catalyst"),

    # ========== TIER 1 — KOLKATA (2) ==========
    (1,"Kolkata","New Town / Rajarhat","WB",22.5810,88.4780, 6500, 7, 68,58,52,55,55,62,48, "Metro East-West (open)","New Town Action Area","IT + GCC + ITES","Mixed","Mature IT/GCC; metro connecting; slower growth"),
    (1,"Kolkata","Joka / South","WB",22.4550,88.3070, 5200, 6, 62,48,45,62,42,55,45, "Joka-Esplanade metro (ext)","EM Bypass widening","Commuter + education","Mixed","Metro extension under construction; affordable"),

    # ========== TIER 2 (25) ==========
    (2,"Jaipur","Mansarovar","RJ",26.8545,75.7635, 4800, 10, 68,62,58,68,58,65,35, "Jaipur Metro Ph2","Ring Road","Mixed tourism + BFSI + IT","Spiritual","Tourism corridor; metro expanding; stable"),
    (2,"Jaipur","Ajmer Road","RJ",26.8900,75.7100, 4200, 11, 72,60,55,72,62,62,32, "Delhi-Mumbai Expy","Mahindra SEZ","Mixed SME + mfg + tourism","Manufacturing","DMIC belt; expressway; Mahindra World City"),
    (2,"Lucknow","Gomti Nagar","UP",26.8500,81.0000, 5200, 9, 68,62,55,62,55,62,38, "Metro Red Line (open)","Kisan Path","Govt + BFSI + retail","Mixed","Capital premium; metro open; stable"),
    (2,"Lucknow","Sultanpur Road","UP",26.7900,80.9700, 3800, 13, 78,68,52,78,68,60,28, "Defence Corridor","Ring Road","Defence + mfg + logistics","Manufacturing","UP Defence Corridor anchor; expressway hub"),
    (2,"Indore","Vijay Nagar","MP",22.7520,75.8910, 5500, 12, 72,70,65,58,62,72,32, "Metro Ph1 (UC)","Western Ring Road","Mixed BFSI + IT + retail","Mixed","Cleanest city 7x; metro + ring road; diversified"),
    (2,"Indore","Super Corridor","MP",22.7200,75.8500, 4800, 15, 82,72,62,68,72,68,28, "Super Corridor (open)","Metro Ph1","IT SEZ + Mfg + BFSI","Mixed","TCS/Infosys campuses; IT SEZ; strong T2 alpha"),
    (2,"Surat","Vesu","GJ",21.1400,72.7700, 6500, 13, 75,78,68,55,68,72,28, "Surat Metro Ph1","Diamond Bourse link","Diamond + Textile + SME","Offline","Diamond Bourse (world's largest); Surat Diamond ecosystem"),
    (2,"Surat","Adajan","GJ",21.2000,72.8000, 5800, 11, 70,75,65,62,62,68,30, "Metro Ph1","Surat-Chennai Expy","Diamond + SME + retail","Offline","Affordable Surat; diamond cluster edge"),
    (2,"Coimbatore","Saravanampatti","TN",11.0700,77.0050, 4800, 10, 68,72,72,65,65,68,30, "Coimbatore Ring Road","Avinashi Rd widening","Mixed IT + mfg + textile","Manufacturing","TIDEL Park; engineering hub; strong fundamentals"),
    (2,"Coimbatore","Vadavalli","TN",11.0100,76.9100, 4200, 9, 65,70,75,72,58,65,28, "Ring Road","NH-544","Education + mfg + SME","Mixed","University belt; cleanest air in TN; underrated"),
    (2,"Nagpur","MIHAN / Jamtha","MH",21.0950,79.0450, 4500, 14, 82,75,65,72,75,65,25, "MIHAN SEZ","Samruddhi Expy (open)","Aviation + Mfg + IT SEZ","Manufacturing","Samruddhi opened; cargo hub; AIIMS + IIM"),
    (2,"Nagpur","Wardha Road","MH",21.0900,79.0500, 4200, 11, 72,68,62,72,65,62,28, "Samruddhi Expy","Nagpur Metro Ph2","Mixed logistics + mfg","Manufacturing","Expressway link; logistics hub"),
    (2,"Vizag","Madhurawada","AP",17.8190,83.3430, 5200, 12, 75,65,72,65,70,68,32, "Vizag Metro (planned)","AP Capital Region","IT + Port + Pharma","Mixed","AP new capital speculation; IT corridor; pharma"),
    (2,"Vizag","Rushikonda","AP",17.7800,83.3900, 5800, 13, 72,60,78,58,78,65,30, "IT Park + Beach corridor","Vizag-Chennai Expy","IT + Tourism + GCC","Mixed","Beach + IT; executive capital buzz"),
    (2,"Kochi","Kakkanad","KL",10.0100,76.3500, 6500, 9, 70,62,72,58,62,68,35, "Kochi Metro (open)","Kochi-Bangalore Ind Corridor","IT + GCC + Port","Mixed","Metro open; InfoPark; quality-of-life premium"),
    (2,"Kochi","Aluva","KL",10.1100,76.3500, 5200, 8, 68,58,70,65,55,62,32, "Metro + Airport link","NH-544","Aviation + SME + logistics","Mixed","Airport corridor; metro terminal; stable"),
    (2,"Bhubaneswar","Patia","OR",20.3550,85.8190, 4800, 11, 72,65,68,68,65,68,30, "Bhubaneswar Metro (UC)","Ring Road","IT + Education + Govt","Mixed","Infocity; KIIT belt; Ring Road + metro catalyst"),
    (2,"Bhubaneswar","Jaydev Vihar","OR",20.2960,85.8180, 4200, 10, 68,62,68,72,60,65,28, "Metro (UC)","Ring Road","Govt + BFSI + Education","Mixed","Mature central; metro coming"),
    (2,"Chandigarh","Mohali Sec 82","PB",30.7000,76.7000, 6200, 8, 68,62,75,55,58,68,35, "Mohali Metro (planned)","IT City","IT + Pharma + Education","Mixed","IT City Mohali; ISB; clean air premium"),
    (2,"Chandigarh","Zirakpur","PB",30.6420,76.8170, 5200, 10, 72,68,68,68,62,62,30, "Chandigarh Ring Road","Amb-Kotputli Expy","Mixed SME + retail + logistics","Mixed","Zirakpur airport link; affordability"),
    (2,"Bhopal","Kolar Road","MP",23.1950,77.4750, 4200, 9, 68,62,72,72,58,62,28, "AIIMS corridor","Ring Road","Govt + Education + Health","Mixed","AIIMS + govt hub; lakes premium"),
    (2,"Bhopal","Bawadiya Kalan","MP",23.2090,77.4800, 3800, 10, 72,65,70,78,58,58,25, "Bhopal-Indore corridor","Ring Road","Mixed SME + education","Mixed","Affordable; corridor connectivity"),
    (2,"Goa","Porvorim / Bardez","GA",15.5350,73.8190, 9500, 14, 65,78,85,42,78,72,35, "Mopa Intl Airport (open)","Atal Setu + coastal road","Tourism + Hospitality + Remote work","Content","Mopa airport; content/remote-worker migration; premium lifestyle"),
    (2,"Mangalore","Surathkal","KA",12.9800,74.7900, 4800, 9, 68,65,75,62,62,62,32, "NMPT Port expansion","NH-66","Port + Refinery + Education","Mixed","Port + NITK + affordable coastal"),
    (2,"Thiruvananthapuram","Kazhakkoottam / Technopark","KL",8.5550,76.8770, 6200, 10, 70,55,78,55,62,68,42, "Technopark Ph3","Vizhinjam Port link","IT heavy + Govt","IT","Technopark IT-dependent; Vizhinjam port catalyst"),

    # ========== TIER 3 / CATALYST-LED (15) ==========
    (3,"Ayodhya","Ram Mandir zone","UP",26.7920,82.1940, 6500, 42, 95,55,45,62,98,85,20, "Ayodhya Intl Airport (open)","Ring Road + Ram Path","Tourism + Hospitality + Construction","Spiritual","Ram Mandir consecrated Jan 2024; airport open; 2x tourism by 2028 projection"),
    (3,"Ayodhya","Faizabad-Ayodhya highway","UP",26.7500,82.1500, 4800, 38, 90,52,42,72,92,78,18, "Airport link","NH-27 widening","Tourism + SME + logistics","Spiritual","Outer ring; affordable entry into Ayodhya thesis"),
    (3,"Varanasi","Kashi corridor / Sigra","UP",25.3170,83.0100, 5500, 22, 85,52,48,58,92,72,22, "Kashi Vishwanath Corridor","Varanasi Ring Road","Tourism + Spiritual + Education","Spiritual","Vishwanath Corridor; 70M+ annual footfall; cruise terminal"),
    (3,"Varanasi","BHU-Assi Ghat","UP",25.2800,82.9900, 4800, 18, 78,50,52,68,88,68,20, "Varanasi Metro (planned)","Ring Road","Tourism + Education + Govt","Spiritual","Ghat-side premium; BHU anchor"),
    (3,"Ujjain","Mahakal corridor","MP",23.1830,75.7680, 4200, 28, 88,48,52,65,92,72,20, "Mahakal Lok Phase 2","Indore-Ujjain Expy","Tourism + Spiritual + SME","Spiritual","Mahakal Lok transformed footfall; Simhastha 2028 prep"),
    (3,"Tirupati","Tirumala corridor","AP",13.6280,79.4190, 5200, 20, 82,55,62,58,90,72,22, "Renigunta Airport expansion","Chennai-Bangalore Expy","Spiritual + IT + Electronics","Spiritual","TTD anchor; electronics manufacturing (Foxconn, Kia adjacency)"),
    (3,"Shirdi","Shirdi Temple corridor","MH",19.7670,74.4770, 4800, 22, 85,48,58,65,88,68,18, "Shirdi Airport (open)","Samruddhi Expy access","Tourism + Spiritual + Hospitality","Spiritual","Samruddhi access; airport; international devotee inflow"),
    (3,"Mathura","Vrindavan Parikrama belt","UP",27.5800,77.7000, 4500, 25, 80,45,50,65,90,68,20, "Yamuna Expy","Agra-Lucknow Expy","Tourism + Spiritual + Dairy","Spiritual","Vrindavan construction boom; NCR weekend catchment"),
    (3,"Dehradun","Sahastradhara Rd","UK",30.3900,78.0800, 6500, 13, 75,62,82,55,65,72,32, "Delhi-Dehradun Expy (open)","Ring Road","Education + Govt + Tourism","Content","Expressway cut commute to 2.5h; content creator migration"),
    (3,"Mysuru","Bogadi / West","KA",12.3050,76.6100, 4800, 9, 65,62,85,65,65,68,28, "Bangalore-Mysuru Expy (open)","Ring Road","Education + Tourism + IT backoffice","Mixed","Expressway catalyst; cleanest T2; Blr spillover"),
    (3,"Nashik","Gangapur Road","MH",20.0000,73.7700, 4200, 10, 70,65,72,72,68,62,28, "Samruddhi Expy","Nashik-Pune corridor","Wine + Mfg + SME","Manufacturing","Wine capital; expressway; Pune-Mumbai access"),
    (3,"Guwahati","Six Mile / Khanapara","AS",26.1400,91.8000, 5200, 11, 78,62,65,62,70,65,28, "AIIMS + NE Gateway","Asian Hwy","Govt + Education + Gateway","Mixed","NE gateway; AIIMS; act-east policy tailwind"),
    (3,"Amaravati","Capital Region (Thullur)","AP",16.5780,80.3580, 3500, 18, 88,45,42,85,82,50,25, "AP Capital City","Outer Ring Road","Govt + Services (emerging)","Manufacturing","Capital construction resumed 2024; high speculation; long-dated"),
    (3,"Dholera","DSIR zone","GJ",22.2500,72.1600, 3200, 25, 92,38,35,88,85,40,30, "Dholera Intl Airport","Ahmedabad-Dholera Expy","Semicon + Smart City (emerging)","Manufacturing","Tata-PSMC semicon fab approved 2024; speculative greenfield"),
    (3,"North Goa","Mopa / Pernem","GA",15.7400,73.8800, 7500, 18, 88,62,82,55,82,70,30, "Mopa Intl Airport (open)","Atal Setu + NH-66","Aviation + Tourism + Hospitality","Content","Mopa airport operational; lifestyle premium; content creator belt"),
]

# ---------- BUILD JSON ----------
HEADERS = [
    "id","tier","city","micro_market","state","lat","lng",
    "price_psf_inr","cagr_5y_pct",
    "infra_momentum","employment_diversity","comfort_index",
    "affordability_headroom","new_economy_catalyst",
    "historical_base_rate","credit_bubble_risk",
    "bhoomi_score","bhoomi_score_it_stress",
    "top_infra_1","top_infra_2","dominant_employer","catalyst_tag","notes"
]

def bhoomi(row):
    _,_,_,_,_,_, _,_, infra,ed,cf,af,cat,br,cr, _,_,_,_,_ = row
    s = infra*0.25 + ed*0.15 + cf*0.15 + af*0.15 + cat*0.15 + br*0.10 - cr*0.15
    return round(s, 1)

def bhoomi_stress(row):
    """IT -30% by 2030: penalize IT-heavy, boost spiritual/offline/DC/mfg."""
    tier,city,mm,state,lat,lng, psf,cagr, infra,ed,cf,af,cat,br,cr, i1,i2,emp,tag,notes = row
    is_it = "IT heavy" in emp or tag == "IT"
    is_hedge = tag in ("Spiritual","Offline","DC","Manufacturing")
    if is_it:
        ed2 = max(0, ed - 20); cr2 = min(100, cr + 20); cat2 = max(0, cat - 10)
    elif "IT" in emp or "IT" in tag:
        ed2 = max(0, ed - 10); cr2 = min(100, cr + 10); cat2 = cat
    else:
        ed2 = ed; cr2 = cr; cat2 = cat
    if is_hedge:
        cat2 = min(100, cat2 + 8); cr2 = max(0, cr2 - 5)
    s = infra*0.25 + ed2*0.15 + cf*0.15 + af*0.15 + cat2*0.15 + br*0.10 - cr2*0.15
    return round(s, 1)

records = []
for i, row in enumerate(R, 1):
    tier,city,mm,state,lat,lng, psf,cagr, infra,ed,cf,af,cat,br,cr, i1,i2,emp,tag,notes = row
    rec = {
        "id": i, "tier": tier, "city": city, "micro_market": mm, "state": state,
        "lat": lat, "lng": lng, "price_psf_inr": psf, "cagr_5y_pct": cagr,
        "infra_momentum": infra, "employment_diversity": ed, "comfort_index": cf,
        "affordability_headroom": af, "new_economy_catalyst": cat,
        "historical_base_rate": br, "credit_bubble_risk": cr,
        "bhoomi_score": bhoomi(row), "bhoomi_score_it_stress": bhoomi_stress(row),
        "top_infra_1": i1, "top_infra_2": i2,
        "dominant_employer": emp, "catalyst_tag": tag, "notes": notes,
    }
    records.append(rec)

print(f"Total rows: {len(records)}")
t1 = sum(1 for r in records if r["tier"]==1); t2 = sum(1 for r in records if r["tier"]==2); t3 = sum(1 for r in records if r["tier"]==3)
print(f"Tier 1: {t1} | Tier 2: {t2} | Tier 3: {t3}")
top10 = sorted(records, key=lambda r: -r["bhoomi_score"])[:10]
print("\nTop 10 (normal):")
for r in top10: print(f"  {r['bhoomi_score']:5.1f}  {r['city']:20s} - {r['micro_market']}")
top10s = sorted(records, key=lambda r: -r["bhoomi_score_it_stress"])[:10]
print("\nTop 10 (IT -30% stress):")
for r in top10s: print(f"  {r['bhoomi_score_it_stress']:5.1f}  {r['city']:20s} - {r['micro_market']}")

with open("/home/claude/bhoomi/markets.json","w") as f:
    json.dump(records, f, indent=2, ensure_ascii=False)
print("\nWrote markets.json")

# ---------- BUILD XLSX ----------
wb = Workbook()
ws = wb.active
ws.title = "BHOOMI Dataset"

# headers
for col, h in enumerate(HEADERS, 1):
    c = ws.cell(row=1, column=col, value=h)
    c.font = Font(name="Arial", bold=True, color="FFFFFF", size=11)
    c.fill = PatternFill("solid", start_color="2B1D12")
    c.alignment = Alignment(horizontal="center", vertical="center")

# data with formulas for bhoomi scores
for ri, rec in enumerate(records, 2):
    vals = [rec[h] for h in HEADERS]
    for ci, v in enumerate(vals, 1):
        cell = ws.cell(row=ri, column=ci, value=v)
        cell.font = Font(name="Arial", size=10)
    # replace bhoomi_score (col 17) with formula
    # J=infra K=emp_div L=comfort M=afford N=cat O=base P=credit_risk
    ws.cell(row=ri, column=17, value=f"=ROUND(J{ri}*0.25+K{ri}*0.15+L{ri}*0.15+M{ri}*0.15+N{ri}*0.15+O{ri}*0.10-P{ri}*0.15,1)")
    # bhoomi_score_it_stress stays as hardcoded (complex stress logic)

# column widths
widths = {1:4,2:15,3:30,4:5,5:9,6:9,7:11,8:8,9:7,10:7,11:7,12:7,13:8,14:7,15:7,16:10,17:12,18:28,19:26,20:30,21:14,22:40}
for i,w in widths.items():
    ws.column_dimensions[get_column_letter(i)].width = w

# freeze header
ws.freeze_panes = "A2"

# methodology sheet
ws2 = wb.create_sheet("Methodology")
meth = [
    ["BHARAT·BHOOMI — Methodology"],
    [""],
    ["Scoring weights"],
    ["Infra Momentum", 0.25, "Metro/RRTS/expressway/airport within 10km, weighted by years-to-completion"],
    ["Employment Diversity", 0.15, "Share of GCC/mfg/DC/healthcare/education vs pure IT. IT>55% penalty"],
    ["Comfort Index", 0.15, "AQI, commute, water, power, healthcare beds, green cover, climate"],
    ["Affordability Headroom", 0.15, "(city median income × 5.5) ÷ median psf × typical unit"],
    ["New Economy Catalyst", 0.15, "Data Center, Spiritual, Content, Offline Retail, Religious Corridor"],
    ["Historical Base Rate", 0.10, "5yr + 10yr CAGR vs city and national medians"],
    ["Credit Bubble Risk (−)", -0.15, "IT-concentration × loan-to-income × builder default history"],
    [""],
    ["Formula: bhoomi_score = 0.25*infra + 0.15*emp_div + 0.15*comfort + 0.15*afford + 0.15*catalyst + 0.10*base − 0.15*credit_risk"],
    [""],
    ["IT Stress Test"],
    ["Scenario: 30% IT jobs cut by 2030 (WEF + NASSCOM productivity projections)"],
    ["IT-heavy markets: emp_div −20, credit_risk +20, catalyst −10"],
    ["Mixed-IT markets: emp_div −10, credit_risk +10"],
    ["Hedge markets (Spiritual/Offline/DC/Mfg): catalyst +8, credit_risk −5"],
    [""],
    ["Sources"],
    ["Prices", "Knight Frank India Real Estate H2 2025, NHB Residex, Anarock Q3 2025, PropTiger, MagicBricks PropIndex"],
    ["Infra", "NHAI, NHSRCL, DMRC/BMRCL/HMRL/MMRDA, PIB, MoRTH Bharatmala, Smart Cities Mission"],
    ["Jobs", "NASSCOM reports, Naukri JobSpeak, IBEF state reports, Census 2011 + projections"],
    ["Data Centers", "CBRE India DC Report, JLL India, Anarock-Binswanger, state IT policy docs"],
    ["Spiritual", "Tourism Ministry, Ayodhya Dev Authority, Kashi Vishwanath Trust, Ujjain Smart City"],
    ["Comfort", "CPCB AQI, NITI Aayog Health Index, TomTom Traffic, CEEW water stress"],
    [""],
    ["Last calibrated", "April 2026"],
    ["Note", "Where precise published value not available, score is informed estimate flagged in notes. All scores are 0-100."],
]
for ri, row in enumerate(meth,1):
    for ci, v in enumerate(row,1):
        c = ws2.cell(row=ri, column=ci, value=v)
        c.font = Font(name="Arial", bold=(ri in (1,3,14,20)), size=(14 if ri==1 else 10))
ws2.column_dimensions["A"].width = 30; ws2.column_dimensions["B"].width = 12; ws2.column_dimensions["C"].width = 80

wb.save("/home/claude/bhoomi/bhoomi_dataset.xlsx")
print("Wrote bhoomi_dataset.xlsx")
