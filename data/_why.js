// 「待驗證」原因：tags＝conflict 教材有衝突／missing 教材冇詳細（靠一般知識或記憶）／unclear 讀唔清（OCR、手寫、目測）／system 體系或機型唔同
Cadet.why={
"pof.spinrec": {
"tags": [
"conflict",
"system"
],
"note": "教材有步驟（RPL、POF03）但各機 POH 不同"
},
"pof.tail": {
"tags": [
"missing"
],
"note": "pof.powercurve（back of power curve）、pof.hsctrl（Mach trim、yaw damper）、pof.stabcontrol、pof.tail：教材無詳細內容，靠一般知識"
},
"pof.stabcontrol": {
"tags": [
"missing"
],
"note": "pof.powercurve（back of power curve）、pof.hsctrl（Mach trim、yaw damper）、pof.stabcontrol、pof.tail：教材無詳細內容，靠一般知識"
},
"pof.overbank": {
"tags": [
"conflict"
],
"note": "Descending turn overbank：POF03 話 descending turn 內翼 AoA 大 → underbank；ENZO 05 話 gliding／powered descent 兩種效應互相抵消。已標 pof.overbank"
},
"pof.powercurve": {
"tags": [
"missing"
],
"note": "pof.powercurve（back of power curve）、pof.hsctrl（Mach trim、yaw damper）、pof.stabcontrol、pof.tail：教材無詳細內容，靠一般知識"
},
"pof.hsctrl": {
"tags": [
"missing"
],
"note": "pof.powercurve（back of power curve）、pof.hsctrl（Mach trim、yaw damper）、pof.stabcontrol、pof.tail：教材無詳細內容，靠一般知識"
},
"pof.supfoil": {
"tags": [
"unclear"
],
"note": "POF05 只見到 key topics 列表，相關圖頁 OCR 無內容；內容係一般航空知識"
},
"pof.arearule": {
"tags": [
"unclear"
],
"note": "POF05 只見到 key topics 列表，相關圖頁 OCR 無內容；內容係一般航空知識"
},
"pof.intakes": {
"tags": [
"missing"
],
"note": "supersonic airfoil／area rule／intakes：教材冇圖頁，卡片係一般知識（）"
},
"pof.u.hows": {
"tags": [
"unclear"
],
"note": "| Areodynamics Lecture 1 | 部分（手寫，OCR 空白，只靠標題） | pof.u.hows（） |"
},
"pof.u.variables": {
"tags": [
"unclear"
],
"note": "| Lecture 2, 3 | 部分（OCR 差，只靠標題＋常識） | pof.u.variables（） |"
},
"pof.u.conserve": {
"tags": [
"unclear"
],
"note": "| Lecture 5 | 部分（OCR 差） | pof.u.conserve（） |"
},
"pof.x.flatplate": {
"tags": [
"unclear"
],
"note": "手寫筆記（Lecture 14）數值係識別出嚟，可能有錯"
},
"pof.x.rexcr": {
"tags": [
"unclear"
],
"note": "| Lecture 14（抽 4 頁） | 已用；數字係手寫，| flatplate, rexcr, sepcost, vgen |"
},
"pof.x.shockseq": {
"tags": [
"missing"
],
"note": "Mach 數值只係示意例子，教材冇精確分界"
},
"pof.x.machbuffet": {
"tags": [
"missing"
],
"note": "rangeend（4° AoA）、phugoid（名稱係常識）、machbuffet（coffin corner 字眼）"
},
"pof.x.trimchg": {
"tags": [
"system"
],
"note": "只來自 ENZO DA40 教材；唔同機型 trim 變化方向可能唔同"
},
"pof.x.rangeend": {
"tags": [
"missing"
],
"note": "rangeend（4° AoA）、phugoid（名稱係常識）、machbuffet（coffin corner 字眼）"
},
"pof.x.phugoid": {
"tags": [
"missing"
],
"note": "rangeend（4° AoA）、phugoid（名稱係常識）、machbuffet（coffin corner 字眼）"
},
"agk.valves": {
"tags": [
"unclear"
],
"note": "| Airspace Materials/AGK01 Intro（PDF＋19 張相 OCR） | 已用 | stress, loads, structcat, fuselage, wings, fatigue, fourstroke, parts, compratio, valves, firin"
},
"agk.vmca": {
"tags": [
"missing"
],
"note": "「最不利weight」冇寫死；投影片列嘅 adverse 條件混合咗 Vmcg／Vmca"
},
"agk.compressor": {
"tags": [
"missing"
],
"note": "投影片寫 centrifugal 每 stage 可達 15:1，我不確定，冇寫入 cards"
},
"agk.turbcool": {
"tags": [
"missing"
],
"note": "渦輪入口temperature（約 1500°C）係投影片例子，唔確定係咪通用數值"
},
"agk.hydroplane": {
"tags": [
"missing"
],
"note": "Hydroplaning speed公式（9×√psi）教材冇詳細解釋，要核對"
},
"agk.compass": {
"tags": [
"missing"
],
"note": "UNOS／ANDS 係一般航空知識，教材文字冇逐頁核對"
},
"agk.envprot": {
"tags": [
"unclear"
],
"note": "限制值（bank 66°、pitch、load factor）來自投影片圖，OCR 不清，只寫概念"
},
"agk.g1000cas40": {
"tags": [
"system"
],
"note": "g1000cas40：Pilot's Guide 寫 VOLTS LOW <25 V，AFM annunciator 寫 <24 V（25 V 熄燈），兩者唔同"
},
"agk.g1000ela": {
"tags": [
"unclear",
"missing"
],
"note": "G1000 ELA 細節只由手冊片段推出，數值唔夠清楚"
},
"agk.fuelicing": {
"tags": [
"missing"
],
"note": "fuelicing：EGME 0.15% 係 PHAK 資料，現代用法／認可要查（）"
},
"agk.mixcons": {
"tags": [
"system"
],
"note": "mixcons：Robson「power >75% 用 full rich」係澳洲教材簡化，須按 POH（）"
},
"agk.poweredfc": {
"tags": [
"system"
],
"note": "poweredfc：upper rudder 例子（B727）來自 ATP；現代機型唔同（）"
},
"agk.o2req": {
"tags": [
"system"
],
"note": "o2req：FAA 規定數字（12,500／14,000／15,000 ft）；CASA、HK CAD 要求唔同，需核對（）"
},
"agk.altsetting": {
"tags": [
"system"
],
"note": "altsetting：「1,000 ft／inHg」係 ATP 概略；FAA 地面誤差 75 ft 係 FAA 數字（）"
},
"agk.da40elec": {
"tags": [
"conflict",
"system"
],
"note": "da40elec：emergency battery 時間三個數：AFM「1 h 30」、ELA 描述 1.24 h、ELA 計算 2.7 h，教材矛盾，。Battery 容量 AFM「10 Ah 或以上」、ELA「11 Ah」"
},
"perf.fuelsg": {
"tags": [
"system"
],
"note": "CASA 考試用 0.72 kg/L；其他體系／實際 fuel density 略有不同"
},
"perf.mtowmlw": {
"tags": [
"system"
],
"note": "數值只適用 C172S／DA40（標明機型）；其他機型唔同"
},
"perf.da40wb": {
"tags": [
"unclear",
"system"
],
"note": "| ENZO DA40 XLT（AFM、W&B Updated、Take-off & Landing、Engine power） | 已用 | da40wb、mzfm、oilcorr、slope、glideratio、engdensity；DA40 圖表 OCR 亂，冇用 chart 數字 |"
},
"perf.da": {
"tags": [
"conflict",
"system"
],
"note": "DA 計算用 ENZO 簡化法（ISA 取 15°C），同其他教材方法略有不同"
},
"perf.tsafety": {
"tags": [
"unclear",
"system"
],
"note": "| AAEP / rpl-ppl-cpl-aeroplane-workbook (CASA) | 已用 | loadsys、index、tsafety、climblimit、xwind；圖表曲線本身 OCR 讀唔到，冇逐點抄 |"
},
"perf.todweight": {
"tags": [
"missing"
],
"note": "「+10% 重 → +25% 距離」係教材經驗口訣，唔係精確計算"
},
"perf.todda": {
"tags": [
"system"
],
"note": "density對take-off距離嘅影響用 ENZO／CASA 簡化數值，唔同機型唔同"
},
"perf.climblimit": {
"tags": [
"unclear",
"system"
],
"note": "| AAEP / rpl-ppl-cpl-aeroplane-workbook (CASA) | 已用 | loadsys、index、tsafety、climblimit、xwind；圖表曲線本身 OCR 讀唔到，冇逐點抄 |"
},
"perf.vy": {
"tags": [
"unclear",
"system"
],
"note": "| Airspace HK / PERF02 Climb, Glide Perf, Range and Endurance (17 張相片 OCR) | 部分用 | 只有 engine & climbing 投影片：perf.trequired／propthrust／prequired／excess"
},
"perf.climbvalues": {
"tags": [
"system"
],
"note": "climbspeed來自不同機型 POH／教材，要睇返自己機型"
},
"perf.endurance": {
"tags": [
"unclear"
],
"note": "C172S range／endurance 數字由圖目測"
},
"perf.chartnotes": {
"tags": [
"conflict"
],
"note": "各 chart 嘅 distance factor 不同（1.15／1.22／1.26），要睇返該張 chart 角落"
},
"perf.factorvar": {
"tags": [
"conflict"
],
"note": "1.15 唔通用；不同 CASA chart 用 1.22／1.26，教材之間數值唔一致"
},
"perf.piperldg": {
"tags": [
"unclear"
],
"note": "BAK ch11：PDF 係掃描圖，用 Vision OCR + 睇圖補咗 landing factors、PA/DA 例子、Cessna／Piper take-off／landing chart 讀法同 Ex 11-1 至 11-7（perf.chartflow／cessnato／pipertoc"
},
"perf.landclimb": {
"tags": [
"unclear"
],
"note": "BAK ch11：PDF 係掃描圖，用 Vision OCR + 睇圖補咗 landing factors、PA/DA 例子、Cessna／Piper take-off／landing chart 讀法同 Ex 11-1 至 11-7（perf.chartflow／cessnato／pipertoc"
},
"perf.landweight": {
"tags": [
"conflict"
],
"note": "BAK 同 CASA 圖對weight影響嘅講法唔同（landing 對 take-off）"
},
"perf.energy": {
"tags": [
"conflict"
],
"note": "教材寫「speed +10% → 能量 +40%」，物理上係 +21%，教材有錯"
},
"perf.brakes": {
"tags": [
"conflict"
],
"note": "同「動能 +40%」教材錯誤有關，煞車距離數字要核對"
},
"perf.c172range": {
"tags": [
"unclear"
],
"note": "Range／endurance 數字係由 POH 圖目測，唔係精確值"
},
"perf.gradient": {
"tags": [
"conflict",
"system"
],
"note": "Climb gradient 6%：BAK（CASA）所述，其他體系 (FAA／EASA) 不同"
},
"perf.vyvmd": {
"tags": [
"conflict"
],
"note": "Vy／Vmd、max endurance speed：加 perf.vyvmd、perf.endspeed 澄清（教材唔一致，）"
},
"perf.endspeed": {
"tags": [
"conflict"
],
"note": "Vy／Vmd、max endurance speed：加 perf.vyvmd、perf.endspeed 澄清（教材唔一致，）"
},
"perf.jetprop": {
"tags": [
"missing"
],
"note": "Jet 同 prop 最佳speed比較教材只簡單帶過，部分係一般知識"
},
"perf.stabtrim": {
"tags": [
"system"
],
"note": "B737 例（FAA 圖），只作示範；唔同機型數值唔同"
},
"nav.hemis": {
"tags": [
"conflict",
"system"
],
"note": "hemis、airspace、tolerance、cta、topdist 係 CASA／Australia 體系；HK／ICAO 可能不同"
},
"nav.airspace": {
"tags": [
"conflict",
"system"
],
"note": "hemis、airspace、tolerance、cta、topdist 係 CASA／Australia 體系；HK／ICAO 可能不同"
},
"nav.holding": {
"tags": [
"missing"
],
"note": "holding／holdentry：教材只有 NDB holding 一張 slide（60 s、rate one）；entry 三區（70° 線）同 ICAO 1.5 min >14000 ft 係我自己嘅航空知識"
},
"nav.holdentry": {
"tags": [
"missing"
],
"note": "holding／holdentry：教材只有 NDB holding 一張 slide（60 s、rate one）；entry 三區（70° 線）同 ICAO 1.5 min >14000 ft 係我自己嘅航空知識"
},
"nav.vorvar": {
"tags": [
"unclear"
],
"note": "| Airspace RNAV01 VOR DME ILS（jpg OCR） | 部分用 | radio, propag, ndb, rbi, ndbrange, adferr, homing, holding, vor, vorvar, cdi, dmeprinc, ils, loc, rod（一"
},
"nav.glideslope": {
"tags": [
"system"
],
"note": "| Ebook ATP Test Prep ch2 | 部分用 | vor, hsi, slant, ils, markers, ilscat, loc, glideslope, rnav（全部 FAA 體系） |"
},
"nav.ilscat": {
"tags": [
"system"
],
"note": "ilscat、vor、marker 資料係 FAA（ATP Test Prep）"
},
"nav.sps": {
"tags": [
"unclear"
],
"note": "| Airspace RNAV02 GPS and Airborne Radar（jpg OCR） | 部分用 | gnss, gpsseg, trilat, pdop, raim, baro, gpserr, sps, wgs84, dgps, rnav, awr（RNAV approach ch"
},
"nav.rnav": {
"tags": [
"system"
],
"note": "| Ebook ATP Test Prep ch2 | 部分用 | vor, hsi, slant, ils, markers, ilscat, loc, glideslope, rnav（全部 FAA 體系） |"
},
"nav.elt": {
"tags": [
"missing"
],
"note": "elt：書寫 121.5／243.0 MHz；我認為現今以 406 MHz 為主，未有教材確認（）"
},
"nav.noraim": {
"tags": [
"system"
],
"note": "noraim：失 RAIM 嘅時間／2 nm 偏差係 Ebook（澳洲）規定，非 HK／ICAO（）"
},
"nav.gpsbudget": {
"tags": [
"conflict"
],
"note": "GPS 精度矛盾：有解釋嘅 error budget（gpsbudget）但未裁決"
},
"nav.awrband": {
"tags": [
"missing"
],
"note": "awrband：slide 嘅「G／I band」字母同標準 C／X 唔同，我唔確定 slide 原意；以 GHz 數字記"
},
"nav.leaning": {
"tags": [
"conflict",
"system"
],
"note": "leaning、fuelpol：ENZO slide 嘅 peak EGT +30／+55 同 contingency 0% 未對 DA40 POH／CASA 原文"
},
"nav.fuelpol": {
"tags": [
"conflict",
"system"
],
"note": "leaning、fuelpol：ENZO slide 嘅 peak EGT +30／+55 同 contingency 0% 未對 DA40 POH／CASA 原文"
},
"nav.padacheck": {
"tags": [
"conflict"
],
"note": "padaAAEP slide 文字「ISA+ 時 PA 較高」同佢自己 Cooma 例子（DA 3,976 > PA 3,496）矛盾；我按例子同標準（Hot → DA 高）寫"
},
"met.hk-fronts": {
"tags": [
"unclear"
],
"note": "| MTE 5 Fronts, Thunderstorms, Airmass（25 頁，手寫多） | 部分用：只用到 OCR 到嘅投影片文字；手寫頁 pdftoppm 冇裝，未能睇圖 | airmass, coldfront, warmfront, occlusion, stationary, ex"
},
"met.hk-windshear": {
"tags": [
"missing"
],
"note": "教材只簡單提到 HKIA 地形wind shear，詳情係憑一般知識"
},
"met.jet": {
"tags": [
"conflict",
"system"
],
"note": "現有 jet 的可降低：「>60 kt」係 MET05 原文，只係同 FAA 50 kt 有別，仍保留（體系差異）"
},
"met.jet-types": {
"tags": [
"unclear"
],
"note": "| Airspace HK / MET05 HK Weather, Jet, TC（23 張） | 已用（手寫／圖頁 OCR 差） | windshear, turb, mountain-wave, cat, jet, jet-types, tc-* |"
},
"met.tc-class": {
"tags": [
"missing"
],
"note": "HK 熱帶氣旋分級wind speed數值教材冇，agent 憑記憶寫，要對 HKO 官方"
},
"met.hk-signals": {
"tags": [
"missing"
],
"note": "信號數值教材冇，係 agent 憑記憶寫（HKO 非教材），要對 HKO 官方"
},
"met.hk-monsoon": {
"tags": [
"missing"
],
"note": "HK 季候風細節教材冇詳列，部分憑記憶"
},
"met.hk-rain": {
"tags": [
"missing"
],
"note": "暴雨警告教材冇，憑記憶寫，要對 HKO 官方"
},
"met.temp-err": {
"tags": [
"missing"
],
"note": "altimetertemperature修正（約 0.4%／°C）係經驗法則，唔係教材原文"
},
"met.trend": {
"tags": [
"system"
],
"note": "INTER 係澳洲用語；HK／ICAO TAF 用 TEMPO／BECMG"
},
"met.sigmet": {
"tags": [
"missing"
],
"note": "HK FIR 發佈單位同 SIGMET 內容係憑記憶，要核對 HKO"
},
"met.burst-size": {
"tags": [
"conflict"
],
"note": "MTE5 microburst wind speed 150 kt／macroburst 120 kt 同 PHAK（headwind 損失 30–90 kt）、ATP（外流 ~45 kt）唔一致，（burst-size）"
},
"met.awr": {
"tags": [
"unclear"
],
"note": "Weather radar 頻帶字母同標準名稱唔同，教材字眼唔準"
},
"met.front-pass": {
"tags": [
"conflict"
],
"note": "MTE5 話過cold front 過後 pressure「突然升」，PHAK／Robson 話先跌後升，兩邊唔一致"
},
"met.tc-names": {
"tags": [
"missing"
],
"note": "US 熱帶氣旋分級用 1 分鐘平均風，HKO 用 10 分鐘（記憶），tc-names"
},
"met.tc-glow": {
"tags": [
"missing"
],
"note": "Foreglow／Afterglow 教材冇，憑記憶寫"
},
"met.tc-fuji": {
"tags": [
"missing"
],
"note": "Fujiwhara 效應教材冇詳述，憑記憶寫"
},
"met.hk-t13": {
"tags": [
"missing"
],
"note": "| HK 信號（T1/3/8/9/10）、HKO wind speed分界 | 憑記憶，全部| hk-t13, hk-t810 |"
},
"met.hk-t810": {
"tags": [
"missing"
],
"note": "| HK 信號（T1/3/8/9/10）、HKO wind speed分界 | 憑記憶，全部| hk-t13, hk-t810 |"
},
"met.const-chart": {
"tags": [
"missing"
],
"note": "Constant pressure chart 解讀教材只簡單提及，其餘係一般知識"
},
"met.speci-atis": {
"tags": [
"missing"
],
"note": "ATIS remark「WS PS MS」係憑記憶，要核對 HK 實際用法"
},
"met.sigmet-types": {
"tags": [
"missing"
],
"note": "SIGMET／AIRMET／Convective 分類憑記憶，要核對 HK／ICAO"
},
"met.density-alt": {
"tags": [
"system"
],
"note": "DA 計算方法同 ENZO 簡化版一致，但其他體系略有不同"
},
"fp.variable": {
"tags": [
"unclear"
],
"note": "| Airspace HK / FP02 Fuel Planning（相片 OCR，約 25 張） | 已用 | fuel-why, fuel-layers, taxi, trip, climb-fuel, variable, final-res, hold-fuel, margin, fuel-t"
},
"fp.fuel-reqs": {
"tags": [
"unclear"
],
"note": "| Airspace HK / FP02 Fuel Planning（相片 OCR，約 25 張） | 已用 | fuel-why, fuel-layers, taxi, trip, climb-fuel, variable, final-res, hold-fuel, margin, fuel-t"
},
"fp.isolated": {
"tags": [
"system"
],
"note": "Fuel 體系：CASA（30／45 min）vs FAA 121（45 min；無 alternate 2 hr；prop flag 30 min+15%）vs Airspace isolated（2 hr or 45 min+15%）"
},
"fp.pdp": {
"tags": [
"unclear"
],
"note": "era／pdp：Airspace 圖片 OCR 簡單，類似 ICAO Annex 6 reduced contingency／ERA 概念，細節未核對"
},
"fp.era": {
"tags": [
"unclear"
],
"note": "era／pdp：Airspace 圖片 OCR 簡單，類似 ICAO Annex 6 reduced contingency／ERA 概念，細節未核對"
},
"fp.pnr": {
"tags": [
"missing"
],
"note": "pnr、etp：公式係一般航空知識，教材冇"
},
"fp.etp": {
"tags": [
"missing"
],
"note": "pnr、etp：公式係一般航空知識，教材冇"
},
"fp.taf3": {
"tags": [
"unclear"
],
"note": "taf3、final reserve／contingency 細節：來自 CPL Knowledge 同 Airspace 表格 OCR"
},
"fp.vfr-on-top": {
"tags": [
"system"
],
"note": "VFR on top 規則來自 FAA 教材，CASA／HK 規定唔同"
},
"fp.ifr-required": {
"tags": [
"unclear"
],
"note": "| Airspace HK / FP03 IFR SID STAR（相片 OCR，約 30 張） | 已用（OCR 差，HK chart 細節部分唔肯定） | vfr-ifr, hk-airspace, ifr-vfr-mix, ifr-required, ats-routes, route-ent"
},
"fp.sid-hk": {
"tags": [
"unclear"
],
"note": "sid-hk／star／rnp-app：HK chart OCR 破碎，只用清楚嘅部分（ROVER、RAMEN、DALOL、3.4%／3.8% gradient、Baro VNAV 0°C）；數值請對返 AIP"
},
"fp.star": {
"tags": [
"unclear"
],
"note": "sid-hk／star／rnp-app：HK chart OCR 破碎，只用清楚嘅部分（ROVER、RAMEN、DALOL、3.4%／3.8% gradient、Baro VNAV 0°C）；數值請對返 AIP"
},
"fp.rnp-app": {
"tags": [
"unclear"
],
"note": "sid-hk／star／rnp-app：HK chart OCR 破碎，只用清楚嘅部分（ROVER、RAMEN、DALOL、3.4%／3.8% gradient、Baro VNAV 0°C）；數值請對返 AIP"
},
"law.icao": {
"tags": [
"missing"
],
"note": "Annex 號碼係 agent 自己嘅航空知識，教材只零星提及"
},
"law.hk": {
"tags": [
"missing"
],
"note": "HK airspace／規例：教材冇，topic law.hk、law.hkair 只係佔位"
},
"law.classes": {
"tags": [
"missing"
],
"note": "ICAO Class B／F 教材冇詳列，係 agent 補充，要核對"
},
"law.hkair": {
"tags": [
"missing"
],
"note": "HK airspace／規例：教材冇，topic law.hk、law.hkair 只係佔位"
},
"law.qnh": {
"tags": [
"system"
],
"note": "QNH 規定用法分 CASA／ICAO／HK，教材冇 HK 版本"
},
"law.rpl": {
"tags": [
"conflict"
],
"note": "執照時數教材 slide 同 CASR 唔一致，已跟 CASR；只有 2024 版"
},
"law.ppl": {
"tags": [
"conflict"
],
"note": "PPL 時數：slide 寫 40 h，CASR integrated 係 35 h，兩者唔一致"
},
"law.cpl": {
"tags": [
"conflict"
],
"note": "CPL non-integrated：slide 250 h，CASR 61.610 係 200 h，兩者唔一致"
},
"law.atpl": {
"tags": [
"system"
],
"note": "ATPL／MPL 要求只對 CASA（2024 版），唔係 HK／ICAO 通則"
},
"law.rf": {
"tags": [
"unclear",
"system"
],
"note": "| Airspace HK/OPS01 CASA VFR Ops（26 張相 OCR） | 已用；VMC 兩張經 Read 睇圖 | vmc, cruise, cd, cg, xpdr, sig, forced, rf, light, lic, med, endorse, alt, taf, fue"
},
"law.matrix": {
"tags": [
"missing"
],
"note": "Risk matrix 色區教材冇列，用 ICAO 通用圖"
},
"rt.overout": {
"tags": [
"conflict"
],
"note": "Over／Out 喺 VHF 嘅用法：教材同實際做法有分歧，唔確定"
},
"rt.readback_items": {
"tags": [
"conflict",
"system"
],
"note": "Readback 範圍 FAA／Parafield／BAK 各有不同，教材唔一致"
},
"rt.digits": {
"tags": [
"missing"
],
"note": "BAK 寫 4 = FOUR，ICAO 係 FOW-er（rt.digits）"
},
"rt.parafield": {
"tags": [
"system"
],
"note": "頻率同「一分鐘內take-off」只來自 ENZO 文件，要核對最新 ERSA"
},
"rt.security": {
"tags": [
"missing"
],
"note": "Security call 例子教材冇詳列"
},
"rt.lostcomms": {
"tags": [
"system"
],
"note": "失聯程序只來自 FAA 教材，唔係 CASA／ICAO"
},
"rt.lights": {
"tags": [
"unclear"
],
"note": "燈號表 OCR 殘缺，穩綠take-off同閃白嘅意思要核對"
},
"rt.elt": {
"tags": [
"missing"
],
"note": "教材只列 121.5／243 MHz，冇提 406 MHz（現行標準）"
},
"rt.minfuel": {
"tags": [
"system",
"missing"
],
"note": "來源只寫到 ATP ch7（FAA），冇確實頁碼；CASA／ICAO 用語可能唔同"
},
"rt.confuse_sound": {
"tags": [
"missing"
],
"note": "rt.confuse_sound 係自己補充，教材冇專章；IELTS 相關內容教材冇，未覆蓋"
},
"hf.acronyms": {
"tags": [
"unclear"
],
"note": "NMATE 縮寫（Boeing）原文 OCR 壞，每個字唔確定"
},
"hf.frms": {
"tags": [
"system"
],
"note": "12 h shift 只係 CASA 小型 operator 例子，唔係法規"
},
"hf.tuc": {
"tags": [
"unclear"
],
"note": "TUC 表（BAK Table 8-1）OCR 排版壞咗，altitude對應時間對唔到；tuc topic 同動畫用咗業界常見大概值（）"
},
"hf.alcohol": {
"tags": [
"system"
],
"note": "HK CAD 規定我唔確定"
}
};
