/* 逐章補題。Cadet.quiz(note id, MC[], 情境[])；次序：題目、正確答案、錯誤選項…、why（英文）、zh。
   MC＝[q, 正確, 錯1, 錯2, 錯3, why, zh]；情境＝[sit, q, 正確, 錯1, 錯2, why]。正確答案永遠寫第一個，載入時自動打亂。 */
Cadet.quiz("gn.pof.advanced-flow-basics",[
["Reynolds number compares which two effects?","Inertia and viscous effects","Lift and drag","Pressure and temperature","Weight and thrust","Re = ρVL/μ, the ratio of inertia to viscous effects.","Re 大即係 inertia 主導。"],
["On a given smooth surface, a higher Reynolds number makes the boundary layer more likely to be:","Turbulent","Laminar","Stationary","Supersonic","Above a critical Re the laminar layer becomes turbulent.","Re 大 → 較易 transition。"],
["Two similar models match in Re and Mach number. At the same AoA they should have the same:","Lift coefficient","Lift force","Wing area","Weight","Dynamic similarity gives the same coefficients, not the same forces.","相同嘅係 coefficient，唔係 force。"]
],[]);
Cadet.quiz("gn.pof.advanced-airfoil-theory",[
["What does the Kutta condition describe?","Flow leaving the sharp trailing edge smoothly","Flow stopping at the wing tip","Air above and below meeting at the same time","A shock forming at the leading edge","It fixes the circulation around the airfoil.","後緣平順離開，唔係「同時到達」。"],
["The Kutta–Joukowski theorem gives lift per unit span as:","Density × speed × circulation","Density × speed squared","Weight × load factor","Drag × aspect ratio","L' = ρV∞Γ.","Γ = circulation。"],
["In thin airfoil theory, the lift curve slope is about:","2π per radian","2π per degree","π per degree","0.5 per radian","This is about 0.11 per degree.","留意單位係 radian。"],
["Why can a turbulent boundary layer stay attached longer than a laminar one?","It carries more energy close to the surface","It has less skin friction","It is always thinner","It has no viscosity","Mixing brings faster air down to the surface.","代價係 skin friction 較大。"]
],[]);
Cadet.quiz("gn.pof.advanced-finite-wing",[
["Compared with the geometric AoA, the effective AoA of a finite wing producing lift is:","Smaller, because of downwash","Larger, because of upwash at the tail","The same at all speeds","Always zero at the tip","Downwash tilts the local relative wind down.","Downwash 令 effective AoA 細咗。"],
["For the same CL, increasing aspect ratio makes the induced drag coefficient:","Decrease","Increase","Stay the same","Become negative","CDi = CL² / (π e AR).","AR 愈大，induced drag 愈細。"],
["Which lift distribution gives the least induced drag for a given lift and span?","Elliptical","Triangular","All lift at the tips","All lift at the root","It gives constant downwash along the span.","Elliptical = 最少 induced drag。"]
],[]);
Cadet.quiz("gn.pof.propeller-aerodynamics",[
["Why is a propeller blade twisted?","To keep a useful AoA along the whole blade","To make the tip travel slower","To reduce engine oil pressure","To make the blade heavier at the tip","The tip moves faster than the root, so it needs a smaller blade angle.","Tip 快，所以 blade angle 細。"],
["With fixed pitch and constant RPM, what happens to blade AoA as airspeed increases?","It decreases","It increases","It stays constant","It always reaches the stall","Forward speed moves the relative wind closer to the chord line.","所以 speed 愈高，thrust 愈細。"],
["What blade setting does a constant-speed propeller normally use for take-off?","Fine pitch, high RPM","Coarse pitch, low RPM","Feathered","Reverse pitch","Fine pitch lets the engine reach full RPM and power.","Take-off = fine，cruise = 較 coarse。"],
["What is propeller slip?","Geometric pitch minus effective pitch","Blade angle minus AoA","RPM minus airspeed","Tip speed minus root speed","It is the difference between theoretical and actual advance per turn.","理論前進距離減實際前進距離。"]
],[
["You fly a fixed-pitch trainer in cruise. You lower the nose and leave the throttle where it is. Airspeed rises.","What do you expect the RPM to do, and what do you do?","RPM rises; reduce throttle if it nears the limit","RPM falls because of more drag; add throttle to hold it","RPM stays fixed; no need to watch it","Higher airspeed reduces blade AoA and load, so a fixed-pitch propeller speeds up."]
]);
/* 已有 MC 嘅 chapters：只補情境題 */
Cadet.quiz("ln.pof.lift",[],[
["You slow from 100 kt to 80 kt and want to stay level at the same weight.","What must you do with AoA?","Increase it, because lift depends on speed squared","Reduce it, because drag is lower","Leave it, because weight has not changed","Less V² needs more CL to keep lift equal to weight."]]);
Cadet.quiz("ln.pof.atmos",[],[
["It is a hot afternoon at a high airfield. The indicated rotation speed is the same as at home.","What should you expect on the take-off run?","A higher TAS and a longer ground roll","A lower TAS and a shorter ground roll","The same ground roll, because IAS is the same","Thin air needs more TAS for the same IAS, and engine and propeller also give less."]]);
Cadet.quiz("ln.pof.airfoil",[],[
["On the walk-around you find rough frost along the upper surface of the wing.","What is the correct decision?","Remove all of it before flight","Take off with extra speed","Take off if it is thinner than a coin","Even thin roughness disturbs the airflow, cuts maximum lift and raises stall speed."]]);
Cadet.quiz("ln.pof.drag",[],[
["You are below minimum drag speed in level flight. Speed is slowly decaying at a fixed power setting.","What is happening to drag, and what helps?","Drag is rising; add power and lower the nose slightly","Drag is falling as you slow; wait and the speed will return","Drag is constant; raise the nose","Below minimum drag speed, induced drag grows as you slow down."]]);
Cadet.quiz("ln.pof.controls",[],[
["You roll into a turn with aileron only. The nose first swings away from the turn.","What is the cause and the fix?","Adverse yaw; coordinate with rudder in the direction of roll","P-factor from the propeller; reduce power to idle before each turn","Dutch roll; use opposite aileron","The down-going aileron adds drag on the rising wing."]]);
Cadet.quiz("ln.pof.highlift",[],[
["You start a go-around with full flap. A colleague suggests raising all the flap at once.","What is the better plan?","Apply power, then retract flap in stages as the POH says","Raise all the flap at once to lose drag, then apply full power to climb","Keep full flap until circuit height","Sudden full retraction loses lift close to the ground."]]);
Cadet.quiz("ln.pof.stability",[],[
["After loading heavy bags at the back, the aircraft is very light in pitch and does not settle after a bump.","What is the most likely cause?","CG too far aft, so static stability is reduced","CG too far forward, so the aircraft is now too stable in pitch","Too much washout on the wing","A short distance between CG and neutral point weakens the restoring moment."]]);
Cadet.quiz("ln.pof.turning",[],[
["In a level turn the ball is on the inside of the turn, towards the lower wing.","What is this and how do you correct it?","A slip; add rudder towards the ball or reduce bank","A skid; add rudder on the side away from the ball and add bank","A stall; push fully forward","Step on the ball: rudder on the side where the ball is."]]);
Cadet.quiz("ln.pof.climb",[],[
["Trees stand close to the end of the runway. You have just lifted off.","Which speed do you use until you are clear of them?","Vx, for the most height over the shortest distance","Vy, for the most height in the shortest time","Cruise climb speed, for better cooling","Obstacle clearance is about climb angle, which comes from excess thrust."]]);
Cadet.quiz("ln.pof.ltt",[],[
["In a single with a clockwise propeller (seen from the cockpit), you raise the nose at full power and low speed. The aircraft yaws left.","What do you do?","Apply right rudder","Apply left rudder","Apply left aileron only","P-factor and slipstream are strongest at high power, low speed and high AoA."]]);
Cadet.quiz("ln.pof.ground",[],[
["On a soft-field take-off the aircraft lifts off at a very low speed.","What do you do next?","Stay in ground effect and accelerate before climbing","Climb steeply at once, before the wheels touch the ground again","Raise all the flap at once","Induced drag rises as you leave ground effect, so the aircraft may sink back."]]);
Cadet.quiz("ln.pof.highspeed",[],[
["In a jet cruising near its Mach limit, you feel buffet and the nose starts to drop.","What is the likely cause?","Shock-induced separation and rearward movement of the centre of pressure","Carburettor icing that reduces power on one side of the aircraft","Too much ground effect","This is Mach buffet and Mach tuck. Reduce Mach smoothly as the manual says."]]);
