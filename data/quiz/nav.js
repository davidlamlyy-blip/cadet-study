Cadet.quiz("gn.nav.earth-position",[
["One degree of latitude equals about:","60 NM","1 NM","15 NM","111 NM","One minute of latitude is about 1 NM.","1° = 60 分 = 60 NM。"],
["What is the shortest route between two points on the Earth?","A great circle","A rhumb line","A parallel of latitude","Any small circle","A great circle's plane passes through the Earth's centre.","最短 = great circle。"],
["Which line keeps a constant true direction?","Rhumb line","Great circle","Isogonal","Prime meridian only","A rhumb line cuts every meridian at the same angle.","Rhumb = 恆定方向。"],
["It is 0300 UTC. What is the time in Hong Kong (UTC+8)?","1100","1900","0500","2300","0300 + 8 hours = 1100.","東面時間較早，所以加。"]
],[
["Your ETA is 0930 UTC in Hong Kong airspace. A friend plans to meet you at 0930 on their watch.","What do you tell them?","Meet me at 1730 local time","Meet me at 0130 local time","0930 is right for both of us","Hong Kong is UTC+8. Always say which time you mean."]
]);
Cadet.quiz("gn.nav.direction",[
["True track is 100° and variation is 5° W. What is the magnetic track?","105°","095°","100°","110°","Variation west, magnetic best: add.","West 加，East 減。"],
["What causes compass deviation?","Metal and electrical fields in the aircraft","The Earth's rotation","Wind","The angle between true and magnetic north","Each aircraft has its own deviation card.","Deviation 係機內造成。"],
["Your heading is 090° and your track is 098°. What is the drift?","8° right","8° left","98° right","No drift","Track is to the right of heading.","Track 喺 heading 右邊 = right drift。"],
["Lines joining places of equal magnetic variation are:","Isogonals","Isobars","Isotherms","Contours","The line of zero variation is the agonic line.","Isogonic lines。"]
],[
["After an hour of flight, your directional indicator reads 270° and the steady compass reads 258° in level, unaccelerated flight.","What do you do?","Reset the DI to the compass, allowing for deviation","Turn the aircraft until the compass also reads 270°","Ignore it, as both can be right","The gyro drifts and needs regular checks against the compass."]
]);
Cadet.quiz("gn.nav.compass-errors",[
["In the northern hemisphere, you accelerate on an easterly heading. The compass shows a turn towards:","North","South","West","No change","ANDS: accelerate north, decelerate south.","北半球 ANDS。"],
["In the northern hemisphere, turning onto north using the compass, you should roll out:","Before the compass reads north","After the compass has passed north","Exactly when it reads north","Only after two full turns","UNOS: undershoot north, overshoot south.","向北要提早改平。"],
["Where are turning errors largest?","On north and south headings","On east and west headings","On all headings equally","Only on the ground","Acceleration errors are largest on east and west.","Turning：N/S；acceleration：E/W。"],
["What is the root cause of these errors?","Magnetic dip","Low oil pressure","Wind shear","The aircraft's flaps","The vertical part of the Earth's field tilts the magnet.","磁場有垂直分量。"]
],[
["Your DI has failed and you must turn onto 180° in the northern hemisphere with the compass.","How do you do it accurately?","Turn at a steady rate and roll out after passing 180°, or use a timed turn","Roll out well before 180°, because the compass always runs ahead of the turn","Turn steeply and stop when it reads 180°","Compass turns onto south need an overshoot. A timed turn avoids the error."]
]);
Cadet.quiz("gn.nav.speed-units",[
["TAS is 110 kt and you have a 15 kt tailwind. What is the ground speed?","125 kt","95 kt","110 kt","165 kt","Ground speed = TAS + tailwind.","Tailwind 加。"],
["At 120 kt ground speed, how far do you go in 10 minutes?","20 NM","12 NM","10 NM","120 NM","120 kt is 2 NM per minute.","120 kt = 每分鐘 2 NM。"],
["IAS stays constant in a climb. What happens to TAS?","It increases","It decreases","It stays constant","It becomes zero","Air density falls, so the aircraft must move faster for the same IAS.","愈高 TAS 愈大。"],
["What does the speed of sound in air depend on?","Temperature","Wind","Aircraft weight","Indicated airspeed","Colder air means a lower speed of sound.","只睇 temperature。"]
],[
["Planned ground speed was 100 kt. After 12 minutes you have covered only 16 NM, with 40 NM to go.","What is your new time to destination, and what else do you check?","30 minutes, then check fuel and tell those who need the new ETA","24 minutes, using the planned speed, because the wind will even out later on","40 minutes; land at once","16 NM in 12 min is 80 kt. 40 NM at 80 kt takes 30 min."]
]);
Cadet.quiz("gn.nav.altimetry",[
["With QNH set, what does the altimeter read on the ground at an airfield?","Airfield elevation","Zero","Flight level","Pressure altitude","QNH gives altitude above mean sea level.","QFE 先係讀 0。"],
["You fly from high pressure to low pressure without changing the altimeter setting. What happens?","You are lower than indicated","You are higher than indicated","Indication and altitude agree","The altimeter reads zero","High to low, watch out below.","實際低過 altimeter 讀數。"],
["Which setting is used for flight levels?","1013.25 hPa","Local QNH","QFE","Area temperature","Flight levels use the standard setting.","FL = standard。"],
["QNH drops by 10 hPa but you do not reset. About how large is the height error near sea level?","300 ft","30 ft","1,000 ft","3,000 ft","About 30 ft per hPa.","10 × 30。"]
],[
["ATC gives QNH 998. You read back 998 but see 1008 on your altimeter.","What is the risk, and what do you do?","You are about 300 ft lower than indicated; set 998 now","You are about 300 ft higher than indicated; leave it as it is safe","There is no risk, as 10 hPa is small","A setting that is too high makes the altimeter read too high."]
]);
Cadet.quiz("gn.nav.wind-dr",[
["In the wind triangle, TAS and heading plus wind gives:","Track and ground speed","Pressure altitude","Compass deviation","Fuel mass","The two vectors add to make the ground vector.","TAS＋wind = ground vector。"],
["Track is 360° and wind is from 090°. Which way do you point the nose?","Right, into the wind","Left, away from the wind","Straight along the track","It does not matter","The wind pushes you left, so correct to the right.","偏向風來嘅方向。"],
["In dead reckoning, you find position from:","Heading, speed, time and wind","Only a GPS","Only a radio bearing","The colour of the ground","You work forward from the last known position.","由已知位置推算。"],
["You must lose 3,000 ft at 500 ft/min with a ground speed of 120 kt. How far out do you start?","12 NM","6 NM","24 NM","3 NM","6 minutes at 2 NM per minute.","3,000 ÷ 500 = 6 min。"]
],[
["Ten minutes after departure, your first checkpoint is 1 NM to the left of the aircraft instead of below it.","What do you do?","Confirm it, work out the track error and correct the heading","Turn towards the checkpoint until the picture ahead looks right again","Hold the heading and hope the wind changes","Check early, calculate and correct. Small errors grow with distance."]
]);
Cadet.quiz("gn.nav.1-in-60-rule",[
["You are 3 NM off track after 45 NM. What is the track error?","4°","3°","15°","45°","3 ÷ 45 × 60 = 4°.","Off ÷ flown × 60。"],
["You are 2 NM off track with 40 NM to go. What is the closing angle?","3°","2°","5°","20°","2 ÷ 40 × 60 = 3°.","Off ÷ remaining × 60。"],
["Track error is 4° and closing angle is 3°. How much must you change heading to reach the destination directly?","7°","1°","4°","12°","Total change = track error + closing angle.","兩個角相加。"],
["If you change heading only by the track error, your new path will be:","Parallel to the planned track","Direct to the destination","Back to the departure point","Away at a larger angle","You stop the drift but do not close the gap.","1 × TE = parallel。"]
],[
["Halfway along a 60 NM leg, you find yourself 2 NM right of track.","What heading change takes you directly to the destination?","8° left","4° left","8° right","Track error 4° plus closing angle 4°, turning left because you are right of track."]
]);
Cadet.quiz("gn.nav.charts-vfr-nav",[
["Which chart shows the most ground detail?","1:250,000","1:500,000","1:1,000,000","1:5,000,000","A larger scale covers less ground with more detail.","分母細 = scale 大。"],
["On a Lambert conformal chart, a straight line is close to:","A great circle","A parallel of latitude","A contour","An isobar","This makes it useful for navigation.","Lambert 直線 ≈ great circle。"],
["Contour lines close together mean:","Steep ground","Flat ground","Deep water","Strong wind","Height changes quickly over a short distance.","愈密愈斜。"],
["What does conformal mean on a chart?","Angles are shown correctly","All areas are equal","All lines are straight","Scale is the same everywhere on Earth","Bearings can then be measured reliably.","角度準。"]
],[
["Your printed chart is one edition old. The route passes near controlled airspace.","What do you do?","Get the current chart and check NOTAMs before departure","Use it, because hills, towns and runways do not move in a year","Fly higher to be safe","Airspace limits and frequencies change between editions."]
]);
Cadet.quiz("gn.nav.diversions-lost",[
["You leave track by 60° to avoid a storm, fly 10 minutes, then turn back 120° for 10 minutes. In still air, how much time is added?","10 minutes","20 minutes","5 minutes","0 minutes","The two legs replace one leg of 10 minutes.","等邊三角形：多咗一條邊。"],
["What is the first priority if you become lost?","Fly the aircraft safely","Find the right chart page","Change frequency many times","Descend to look at road signs","Aviate, navigate, communicate.","先 aviate。"],
["To estimate your most probable position, you use:","Last fix, heading, ground speed and time","Fuel colour and oil temperature","The next airport's ATIS","The passenger's guess","Then draw an area of uncertainty around it.","由 last fix 推算。"]
],[
["A checkpoint has not appeared five minutes after its ETA. Fuel is good and visibility is fine.","What do you do first?","Hold heading, check compass against DI, log time and work out a likely position","Turn left and right to search for it, and write down the time when you find it again","Descend low to read signs","Keep it simple and predictable. Ask ATC early if still unsure."],
["You enter cloud by accident on a VFR flight and are not instrument rated.","What is the best immediate action?","Look at the instruments, keep wings level, then make a gentle turn back","Look outside for the ground and dive","Climb steeply on the same heading until you come out of the top of the cloud","Control by instruments first, then leave by the known clear route. Tell ATC."]
]);
Cadet.quiz("gn.nav.radio-aids",[
["VHF radio waves mainly travel:","In a straight line","By bouncing off the ionosphere","Along the sea bed","Through mountains","VHF range is limited by line of sight.","VHF = line of sight。"],
["How do you usually get more VHF range?","Climb higher","Fly slower","Lower the flaps","Turn off the transponder","Greater height extends the line of sight.","愈高收得愈遠。"],
["Which waves return to Earth from the ionosphere?","Sky waves","Direct waves","Surface waves","Microwave beams","HF uses sky waves for long range.","HF 長距離靠 sky wave。"]
],[
["You are low behind a ridge and cannot hear the tower on VHF.","What is the most likely reason and fix?","The ridge blocks line of sight; climb or move if safe","The tower has closed for the day; join and land without a call","Your compass is wrong; reset it","VHF needs a clear path between aerials."]
]);
Cadet.quiz("gn.nav.ndb-adf",[
["Magnetic heading is 050° and relative bearing is 030°. What is the magnetic bearing to the NDB?","080°","020°","260°","030°","MB = MH + RB.","050 + 030。"],
["When is ADF night effect worst?","Around sunrise and sunset","At midday","In calm wind only","When flying overhead","Sky waves mix with ground waves.","日出日落最差。"],
["Why must you listen to the NDB ident while using it?","The ADF may have no warning flag if the signal fails","It makes the needle move faster","It improves the range","It resets the compass","The needle can stay still and mislead you.","冇 failure flag。"],
["Homing to an NDB in a crosswind without correction gives:","A curved track","A straight track","A perfect circle","A track away from the station","The wind keeps moving you off the direct line.","Homing 會畫弧。"]
],[
["A standard right-hand hold has an inbound track of 360°. You reach the fix on heading 330°.","Which entry do you use?","Direct","Parallel","Teardrop","For inbound 360° with right turns, headings from 290° through 360° to 110° use the direct entry."],
["Near a thunderstorm, the ADF needle keeps swinging towards the cloud.","What do you do?","Do not trust it; use another aid and stay clear of the storm","Follow it, as the needle always points to the station when it moves","Turn up the volume and carry on","Lightning gives strong static that pulls the needle."]
]);
Cadet.quiz("gn.nav.vor-dme",[
["You are due east of a VOR. Ignoring variation differences, which radial are you on?","090","270","360","180","Radials are measured from the station.","Radial = 由 station 向外。"],
["The CDI is centred with 270 set and FROM showing. Which radial are you on?","270","090","180","360","With FROM, the OBS shows the radial.","FROM = OBS 就係 radial。"],
["You are overhead a DME at about 12,000 ft above it. What does the DME read?","About 2 NM","0 NM","12 NM","About 20 NM","DME measures slant range: 12,000 ft is about 2 NM.","Overhead 讀嘅係高度。"],
["What happens to the CDI if you change heading but stay in the same place?","Nothing","It moves to full scale","It reverses","The flag changes at once","VOR indications depend on position, not heading.","VOR 同 heading 無關。"]
],[
["Flying to a VOR, the needle swings, the flag goes OFF and then shows FROM.","What happened, and what do you do?","You passed over the station; hold heading until the needle settles","The VOR has failed; turn back to the last station and start again","You are on the wrong frequency; descend","This is the cone of confusion above the station."],
["You tune a VOR for your next leg. The needle looks steady but you hear no ident.","What do you do?","Do not use it for navigation until you identify it","Use it, because a steady needle proves that the signal is good","Use it, but fly faster","No ident can mean maintenance, wrong station or out of range."]
]);
Cadet.quiz("gn.nav.ils",[
["On an ILS, the glide slope pointer is below centre. Where are you?","Above the glide path","Below the glide path","Left of the centreline","On the glide path","Fly towards the pointer.","Pointer 喺下面 = 你太高。"],
["What does the localiser provide?","Guidance to the runway centreline","Vertical guidance","Distance to the runway","Wind direction","The glide slope gives vertical guidance.","Localiser = 左右。"],
["Ground speed is 120 kt on a 3° glide path. What rate of descent do you need?","About 600 ft/min","About 300 ft/min","About 1,200 ft/min","About 120 ft/min","Rule of thumb: 5 × ground speed.","5 × GS。"],
["Ground speed increases on the glide path. Your rate of descent must:","Increase","Decrease","Stay the same","Become zero","The path is fixed, so faster means a higher descent rate.","GS 愈大，ROD 愈大。"]
],[
["At decision altitude on an ILS, you can see only cloud.","What do you do?","Start the missed approach at once","Go 100 ft lower to look, as lights are often just below","Level off and wait for lights","Without the required visual reference at DA, you must go around."]
]);
Cadet.quiz("gn.nav.gnss",[
["How many satellites are needed for a three-dimensional position?","4","2","3","6","The fourth removes the receiver clock error.","第 4 粒處理 clock error。"],
["What does RAIM check?","The integrity of the GPS position","The fuel quantity","The strength of the wind","The aircraft's weight","It warns when the position may not be reliable.","Integrity = 信唔信得過。"],
["How many satellites does RAIM need to detect a fault, without baro aiding?","5","3","4","2","Six are needed to detect and exclude the faulty one.","Detect 5，exclude 6。"],
["Which PDOP value is best?","A low value","A high value","Exactly 10","Any value above 6","Low PDOP means the satellites are well spread.","愈低愈好。"]
],[
["Your GPS track line leads through terrain that your chart shows as higher than your altitude.","What do you do?","Trust the threat, climb or turn away, then check the waypoint entry","Follow it, because GPS is accurate and the route was accepted by the unit","Zoom out so the terrain is not shown","The position may be right while the route is wrong. Check data entry against the chart."],
["The GPS shows a loss of integrity message while you navigate visually.","What do you do?","Cross-check with map and other aids, and stop using it as the main source","Restart it many times and look inside","Ignore it for now, as the moving map still moves and agrees with your planned track","A moving map can look normal while the position is wrong."]
]);
Cadet.quiz("gn.nav.weather-radar",[
["What does airborne weather radar mainly detect?","Water drops and rain","Clear air turbulence","Wind direction","Temperature","It reflects from precipitation, mostly in convective cloud.","睇雨，唔係 CAT。"],
["Why is radar tilt important?","The beam may pass above or below the storm core","It changes engine power","It turns off the stall warning","It sets the QNH","A wrong tilt can hide a storm or show ground returns.","Tilt 錯會睇漏。"],
["Why must you not use weather radar near people or refuelling on the ground?","Its radiation can be harmful","It uses too much fuel","It makes the tyres hot","It blocks the ATIS","Follow the safe distances in the manual.","輻射危險。"]
],[
["Radar shows a strong red area with a black area behind it.","What is the safest reading?","Heavy rain may be blocking the beam, so do not assume it is clear behind","The black area shows no rain, so it is a safe way through the line of storms","The radar has failed; ignore everything","Heavy rain can weaken the beam and hide another cell."]
]);
Cadet.quiz("gn.nav.time-daylight",[
["45° of longitude equals how much time?","3 hours","45 minutes","4 hours","1.5 hours","15° equals one hour.","45 ÷ 15。"],
["What does the six-figure group 241530 usually mean in aviation?","Day 24, 1530 UTC","24 hours 15 minutes 30 seconds","1530 on 2 April","Longitude 24° 15' 30\"","It gives day of month, then hours and minutes.","日＋hhmm。"],
["You cross the International Date Line flying east. The date:","Goes back one day","Goes forward one day","Does not change","Changes by one week","Eastbound you repeat a day.","向東減一日。"],
["Evening civil twilight ends when the centre of the sun is how far below the horizon?","6°","0°","12°","18°","This is used to define the end of daylight for VFR in many rules.","Civil = 6°。"]
],[
["Your ETA is 12 minutes before the end of daylight. You are day VFR only, with a headwind stronger than forecast.","What do you do?","Divert early to a nearer airfield or turn back","Continue, because 12 minutes is enough margin for a short leg","Fly faster and lower","A small delay puts you in the dark. Cloud and hills make it dark earlier."]
]);
Cadet.quiz("gn.nav.vfr-procedures",[
["What makes the best visual checkpoint?","A unique feature confirmed by others near it","Any small road","A single tree","A moving ship","Confirm with two or three matching features.","要獨特同可以核對。"],
["You cover 8 NM between two points in 5 minutes. What is the ground speed?","96 kt","40 kt","80 kt","160 kt","8 ÷ 5 × 60 = 96 kt.","每分鐘 1.6 NM。"],
["What does 406 MHz on an ELT do?","Sends a signal that satellites can receive","Calls the tower by voice","Sets the transponder code","Gives the ATIS","121.5 MHz is used for homing at short range.","406 = 衛星。"],
["Where two position lines meet, you have:","A fix","A drift angle","A heading","A flight level","A crossing angle near 90° is most accurate.","兩條 position line 相交。"]
],[
["You set a SARTIME of 0600 UTC. You land safely at 0545 and start talking with friends.","What must you do?","Cancel the SARTIME now","Wait, as it ends by itself","Cancel it on your next flight","If it is not cancelled, search and rescue action can start."],
["Cloud ahead is lowering towards the hills and visibility is getting worse.","What is the best decision?","Turn back or divert while you still have good visibility","Descend below the cloud and follow the valley until it improves","Climb into cloud without a clearance","Early decisions keep more options open."]
]);
Cadet.quiz("gn.nav.flight-computer",[
["Fuel flow is 36 litres per hour. How much is used in 50 minutes?","30 litres","36 litres","43 litres","18 litres","36 × 50 ÷ 60 = 30 litres.","先計每分鐘 0.6 L。"],
["Why estimate the answer before using a flight computer?","The slide rule does not show the decimal point","The estimate is always exact","It makes the scale larger","It removes wind error","A rough check stops errors of ten times.","防止差 10 倍。"],
["If wind is given in degrees true, what track must you use on the wind side?","True track","Magnetic track","Compass track","Any track","Use the same north reference for all directions.","全部 true 或者全部 magnetic。"]
],[
["Your calculator gives 14 litres for a flight of about 3 hours at 45 litres per hour.","What do you do?","Reject it and calculate again; it should be about 135 litres","Accept it, as calculators do not make errors","Add 10% and go","3 × 45 = 135. A decimal or key error is likely."]
]);
Cadet.quiz("gn.nav.worked-examples",[
["True track is 350° and variation is 12° W. What is the magnetic track?","002°","338°","012°","350°","350 + 12 = 362, which is 002°.","過 360 就減 360。"],
["Elevation is 500 ft, QNH is 1023 hPa. At 30 ft per hPa, what is the pressure altitude?","200 ft","800 ft","500 ft","300 ft","(1013 − 1023) × 30 = −300 ft.","QNH 高 → PA 低。"],
["Your first fix is 2 NM left of track. The next fix, 30 NM later, is 1 NM right. What angle do you use from the first fix to the second?","6°","2°","4°","30°","The change across track is 3 NM: 3 ÷ 30 × 60 = 6°.","喺兩邊，所以相加。"]
],[
["You work out a wind of 040°/90 kt from two visual fixes. The forecast was 050°/20 kt and the air is smooth.","What is the best next step?","Check the fixes, times and arithmetic before using it","Use it at once for all legs, because measured wind is always better","Report severe wind to ATC","A result far from the forecast usually means a fix or timing error."]
]);
