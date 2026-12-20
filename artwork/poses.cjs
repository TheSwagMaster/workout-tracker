// Each pose describes head, shoulders, hips, then the near/far arm and leg chains.
// Coordinates share a floor at y=146. The second pose can reuse a first pose's equipment.
const pose=(axis,arm,leg,farArm,farLeg,props={})=>({axis,arm,leg,farArm,farLeg,...props});
const bench=[42,88,49,10], tall=[88,28,84,47,83,86];
const legsUp=[85,115,86,139,99,145], legsFar=[69,113,68,139,80,145];
const squatTop=pose(tall,[97,69,106,52],legsUp,[88,66,103,52],legsFar,{load:'goblet'});
const squatLow=pose([103,56,97,74,68,112],[110,91,119,78],[97,109,86,139,101,145],[101,89,116,76],[82,108,66,139,77,145],{load:'goblet'});
const pushTop=pose([150,77,137,89,92,102],[133,112,135,138],[64,116,42,132,34,145],[141,112,147,138],[60,112,34,129,27,145]);
const pushLow=pose([156,117,140,124,91,126],[117,112,135,138],[64,127,42,134,34,145],[126,111,147,138],[61,122,34,129,27,145]);
const declineTop=pose([149,89,137,101,92,88],[137,119,138,138],[68,80,49,75,43,86],[141,120,150,138],[63,75,42,75,35,86],{support:[26,87,35,10]});
const declineLow=pose([155,115,139,122,92,109],[119,113,138,138],[68,98,49,75,43,86],[128,115,150,138],[65,93,42,75,35,86],{support:[26,87,35,10]});
const hanging=pose([99,75,98,93,99,119],[76,69,70,43],[106,132,109,143,118,145],[122,69,128,43],[91,132,88,143,96,145],{bar:true,front:true});
const pulled=pose([99,29,98,48,99,83],[71,66,70,43],[105,108,109,131,117,138],[126,66,128,43],[91,108,88,131,95,138],{bar:true,front:true});
const hangWide=pose(hanging.axis,[70,69,51,43],hanging.leg,[127,69,147,43],hanging.farLeg,{bar:true,front:true});
const pullWide=pose(pulled.axis,[62,62,51,43],pulled.leg,[136,62,147,43],pulled.farLeg,{bar:true,front:true});
const rowLow=pose([117,55,104,67,67,90],[107,92,109,115],[86,111,85,139,98,145],[99,92,100,116],[69,112,58,139,71,145],{load:'two'});
const rowHigh=pose(rowLow.axis,[77,73,91,87],rowLow.leg,[66,73,78,91],rowLow.farLeg,{load:'two'});
const hipLow=pose([42,73,57,88,90,121],[68,99,90,119],[121,101,132,139,146,145],[64,100,86,118],[112,99,121,139,134,145],{support:bench,load:'hip'});
const hipHigh=pose([41,71,58,88,94,87],[69,90,94,86],[127,88,132,139,146,145],[66,84,90,86],[117,84,121,139,134,145],{support:bench,load:'hip'});
const hingeTop=pose(tall,[94,69,101,91],legsUp,[84,68,91,90],legsFar,{load:'two'});
const hingeLow=pose([129,62,114,71,73,87],[115,91,114,115],[83,109,86,139,99,145],[105,88,104,114],[68,108,68,139,80,145],{load:'two'});
const calfLow=pose(tall,[101,60,117,54],legsUp,[100,57,112,54],legsFar);
const calfHigh=pose([88,20,84,39,83,78],[101,57,117,54],[85,106,89,132,100,145],[100,55,112,54],[69,104,72,132,80,145]);
const lungeStart=pose([92,29,89,48,88,87],[102,69,94,90],[103,113,119,139,132,145],[76,68,72,92],[72,113,62,139,72,145]);
const lungeLow=pose([100,51,97,70,92,107],[107,90,101,111],[123,113,126,139,139,145],[83,89,80,111],[70,133,56,130,45,145]);
const bridgeSingle=(p,bed)=>({...p,load:null,support:bed?[28,88,65,10]:bench,farLeg:p===hipLow?[104,93,116,78,126,79]:[110,65,127,60,136,63]});
const uprightCurl=pose(tall,[91,69,95,94],legsUp,[73,69,77,93],legsFar,{load:'two'});
const liftedCurl=pose(tall,[93,72,107,50],legsUp,[76,71,91,49],legsFar,{load:'two'});
const frontAxis=[100,28,100,47,100,86];
const frontLeg=[113,113,116,138,127,145],frontFar=[87,113,84,138,73,145];
const tallFront=(arm,farArm,props)=>pose(frontAxis,arm,frontLeg,farArm,frontFar,{front:true,...props});
const seatedTop=pose([87,31,86,49,87,89],[105,69,104,83],[118,89,118,138,134,145],[98,67,100,83],[108,87,107,138,122,145],{support:[62,99,49,9]});
const forearm=pose([148,107,134,115,91,118],[135,139,155,140],[63,125,41,134,35,145],[142,139,165,140],[60,122,33,133,26,145]);
const supine=pose([51,128,67,136,102,136],[82,133,95,140],[130,135,157,137,166,142],[78,136,91,142],[128,131,151,134,160,139]);
const table=pose([145,83,130,97,91,112],[132,74,133,57],[63,124,47,139,37,145],[144,75,147,57],[59,122,38,139,29,145],{table:true});
const proneKnees=pose([138,86,122,95,84,96],[122,116,123,138],[85,138,56,139,47,144],[132,115,134,138],[74,136,47,137,39,143]);
const sideHold=pose([141,97,124,104,89,117],[127,137,150,140],[60,126,36,137,31,146],[105,109,91,113],[57,122,35,132,29,141],{front:true});
const sled=pose([150,71,137,83,89,87],[136,115,136,138],[62,84,45,78,37,82],[142,111,147,138],[58,79,37,76,30,82],{support:[20,83,38,9]});
const presets={
 'pull-up-negative':['Position haute','Descends lentement',pulled,hanging],
 'push-up':['Bras tendus','Position basse',pushTop,pushLow],
 'shoulder-press':['Haltères aux épaules','Bras au-dessus',tallFront([130,68,130,43],[70,68,70,43],{load:'two'}),tallFront([120,36,119,12],[80,36,81,12],{load:'two'})],
 'one-arm-row':['Bras vers le sol','Coude près du corps',pose([121,59,107,72,70,83],[109,96,109,119],[85,114,88,139,102,145],[122,87,144,106],[67,114,62,138,73,145],{support:[136,111,40,9],load:'one'}),pose([121,59,107,72,70,83],[78,72,91,87],[85,114,88,139,102,145],[122,87,144,106],[67,114,62,138,73,145],{support:[136,111,40,9],load:'one'})],
 'curl':['Bras bas','Avant-bras relevés',uprightCurl,liftedCurl],
 'forearm-plank':['Maintiens l’alignement',null,forearm],
 'hanging-leg-raise':['Jambes basses','Jambes relevées',hanging,{...hanging,leg:[121,114,151,108,161,111],farLeg:[113,109,141,103,152,105]}],
 'goblet-squat':['Debout','Position basse',squatTop,squatLow],
 'hip-thrust':['Hanches basses','Hanches hautes',hipLow,hipHigh],
 'bulgarian-split-squat':['Pied arrière en appui','Genou arrière vers le sol',{...lungeStart,load:'two',farLeg:[64,113,44,103,35,104],support:[21,107,36,9]},{...lungeLow,load:'two',farLeg:[64,126,44,103,35,104],support:[21,107,36,9]}],
 'romanian-deadlift':['Debout','Hanches vers l’arrière',hingeTop,hingeLow],
 'standing-calf-raise':['Talons bas','Talons relevés',calfLow,calfHigh],
 'bicycle-crunch':['Coude vers genou opposé','Change de côté',pose([56,99,71,115,103,133],[94,105,65,105],[89,95,129,104,138,109],[63,93,55,105],[133,125,162,122,173,125]),pose([55,99,70,115,103,133],[57,94,55,105],[134,123,159,119,171,120],[91,102,66,102],[90,93,128,104,139,110])],
 'side-plank':['Maintiens l’alignement',null,sideHold],
 'chin-up':['Bras tendus, supination','Menton au-dessus',{...hanging,barGrip:'under'},{...pulled,barGrip:'under'}],
 'decline-push-up':['Bras tendus','Position basse',declineTop,declineLow],
 'arnold-press':['Paumes vers toi','Bras au-dessus',tallFront([114,68,110,43],[86,68,90,43],{load:'two'}),tallFront([120,37,118,13],[80,37,82,13],{load:'two'})],
 'bent-over-row':['Bras vers le sol','Coudes en arrière',rowLow,rowHigh],
 'lateral-raise':['Bras le long du corps','Bras vers les côtés',tallFront([119,69,122,94],[81,69,78,94],{load:'two'}),tallFront([139,51,160,53],[61,51,40,53],{load:'two'})],
 'hammer-curl':['Prise neutre, bras bas','Prise neutre, bras fléchis',{...uprightCurl,load:'neutral'},{...liftedCurl,load:'neutral'}],
 'dead-bug':['Bras et genoux relevés','Bras et jambe opposés',pose([50,130,66,137,101,136],[67,108,67,83],[103,101,133,101,142,107],[79,109,81,85],[98,107,126,107,136,114]),pose([50,130,66,137,101,136],[41,118,19,108],[130,128,158,125,168,130],[79,108,81,85],[99,105,127,105,136,111])],
 'russian-twist':['Tourne d’un côté','Tourne de l’autre',pose([72,76,80,93,104,133],[100,111,117,112],[129,107,148,136,158,144],[98,104,113,108],[122,104,139,136,148,144],{load:'one'}),pose([83,72,88,92,104,133],[66,100,58,109],[129,107,148,136,158,144],[73,97,59,107],[122,104,139,136,148,144],{load:'one'})],
 'front-squat':['Charge aux épaules','Position basse',{...squatTop,load:'front',arm:[107,61,97,45],farArm:[96,59,88,45]},{...squatLow,load:'front',arm:[121,84,111,73],farArm:[109,82,104,70]}],
 'single-leg-hip-thrust':['Hanches basses','Hanches hautes',bridgeSingle(hipLow,false),bridgeSingle(hipHigh,false)],
 'walking-lunge':['Avance d’un pas','Descends en fente',lungeStart,lungeLow],
 'single-leg-deadlift':['Debout, en appui','Buste et jambe en opposition',{...hingeTop,load:'one',farLeg:[70,108,69,126,80,131]},{...hingeLow,load:'one',farLeg:[46,82,20,75,15,85]}],
 'single-leg-calf-raise':['Talon bas','Talon relevé',{...calfLow,farLeg:[74,110,58,101,61,113]},{...calfHigh,farLeg:[74,100,58,91,61,103]}],
 'floor-leg-raise':['Jambes près du sol','Jambes relevées',supine,{...supine,leg:[109,102,113,74,123,73],farLeg:[103,102,108,74,116,73]}],
 'plank-walkup':['Appui sur les avant-bras','Appui sur les mains',forearm,pushTop],
 'wide-grip-pull-up':['Bras tendus, prise large','Menton au-dessus',hangWide,pullWide],
 'floor-press':['Coudes près du sol','Haltères au-dessus',pose([47,129,67,136,108,136],[91,137,90,112],[132,109,149,139,163,145],[79,133,78,110],[126,106,142,138,155,145],{load:'two'}),pose([47,129,67,136,108,136],[74,111,78,86],[132,109,149,139,163,145],[65,111,68,86],[126,106,142,138,155,145],{load:'two'})],
 'reverse-fly':['Bras vers le sol','Ouvre les bras',rowLow,pose(rowLow.axis,[131,70,155,63],rowLow.leg,[79,57,60,44],rowLow.farLeg,{load:'two'})],
 'overhead-triceps':['Charge derrière la tête','Bras au-dessus',pose(tall,[92,26,77,47],legsUp,[83,24,75,43],legsFar,{load:'one'}),pose(tall,[92,28,94,10],legsUp,[84,27,91,11],legsFar,{load:'one'})],
 'concentration-curl':['Bras bas, coude sur la cuisse','Fléchis le coude',pose([110,42,98,60,82,91],[115,91,112,117],[116,96,121,140,132,145],[100,80,107,93],[105,99,98,139,110,145],{support:[54,102,45,9],load:'one'}),pose([110,42,98,60,82,91],[115,91,126,68],[116,96,121,140,132,145],[100,80,107,93],[105,99,98,139,110,145],{support:[54,102,45,9],load:'one'})],
 'reverse-curl':['Paumes vers le sol','Fléchis les coudes',{...uprightCurl,load:'over'},{...liftedCurl,load:'over'}],
 'hollow-hold':['Maintiens la position',null,pose([55,113,70,121,103,136],[47,108,27,101],[130,124,157,114,169,112],[53,106,33,97],[126,119,153,109,165,108])],
 'hanging-knee-raise':['Genoux bas','Genoux relevés',hanging,{...hanging,leg:[134,99,137,132,148,137],farLeg:[126,96,127,126,137,132]}],
 'reverse-lunge':['Debout','Un pied recule',lungeStart,lungeLow],
 'seated-calf-raise':['Talons bas','Talons relevés',seatedTop,{...seatedTop,leg:[117,89,121,130,134,145],farLeg:[106,87,109,130,122,145]}],
 'weighted-crunch':['Épaules proches du sol','Omoplates relevées',pose([54,124,69,135,104,136],[86,130,82,120],[130,107,144,139,158,145],[76,131,77,120],[123,105,137,137,148,145],{load:'one'}),pose([64,97,78,111,104,136],[96,116,91,104],[130,107,144,139,158,145],[89,117,88,103],[123,105,137,137,148,145],{load:'one'})],
 'bird-dog':['À quatre pattes','Bras et jambe opposés',proneKnees,{...proneKnees,arm:[146,91,168,91],farLeg:[58,95,33,94,25,100]}],
 'inverted-row':['Bras tendus sous la table','Poitrine vers la table',table,{...table,axis:[144,53,129,66,88,99],arm:[115,87,133,57],farArm:[131,88,147,57]}],
 'bed-push-up':['Pieds sur le lit','Position basse',sled,{...sled,axis:[155,107,138,116,89,101],arm:[120,109,136,138],farArm:[129,111,147,138]}],
 'pike-push-up':['Hanches hautes','Tête entre les mains',pose([146,104,131,109,95,65],[132,125,134,138],[69,101,48,138,39,145],[143,124,146,138],[64,100,41,135,33,145]),pose([140,132,123,121,94,65],[112,118,134,138],[69,101,48,138,39,145],[125,119,146,138],[64,100,41,135,33,145])],
 'backpack-row':['Sac vers le sol','Sac vers le buste',{...rowLow,load:'bag-held'},{...rowHigh,load:'bag-held'}],
 'diamond-push-up':['Mains rapprochées','Position basse',{...pushTop,farArm:[140,110,139,138]},{...pushLow,farArm:[130,115,139,138]}],
 'backpack-curl':['Sac en bas','Sac relevé',{...uprightCurl,load:'bag-held'},{...liftedCurl,load:'bag-held'}],
 'shoulder-tap':['Appui sur les mains','Touche l’épaule opposée',pushTop,{...pushTop,arm:[113,106,143,92]}],
 'backpack-squat':['Debout, sac sur le dos','Position basse',{...squatTop,load:'bag-back'},{...squatLow,load:'bag-back'}],
 'bed-hip-thrust':['Hanches basses','Hanches hautes',bridgeSingle(hipLow,true),bridgeSingle(hipHigh,true)],
 'backpack-single-deadlift':['Debout, sac en main','Buste et jambe en opposition',{...hingeTop,load:'bag-held',farLeg:[70,108,69,126,80,131]},{...hingeLow,load:'bag-held',farLeg:[46,82,20,75,15,85]}],
 'step-calf-raise':['Talon sous la marche','Talon relevé',{...calfLow,farLeg:[74,110,58,101,61,113],support:[94,134,34,12],leg:[84,110,84,137,104,134]},{...calfHigh,farLeg:[74,100,58,91,61,103],support:[94,134,34,12],leg:[85,101,89,122,104,134]}],
 'wall-push-up':['Bras tendus','Poitrine vers le mur',pose([116,57,106,73,86,100],[120,81,141,82],[67,122,55,138,62,145],[124,75,141,76],[59,121,48,137,55,144],{wall:true}),pose([131,55,120,71,92,98],[110,92,141,82],[69,119,55,138,62,145],[120,87,141,76],[59,121,48,137,55,144],{wall:true})],
 'incline-push-up':['Bras tendus','Poitrine vers le support',pose([139,52,124,67,83,97],[134,87,142,104],[58,121,41,134,34,145],[146,85,153,105],[53,119,33,134,26,145],{support:[132,111,40,9]}),pose([149,83,131,94,85,111],[117,86,142,104],[61,126,41,134,34,145],[129,85,153,105],[53,122,33,134,26,145],{support:[132,111,40,9]})]
};
// A, B and their cues can be shared only when the stance and equipment match.
const aliases={
 npu:'pull-up-negative',pu:'push-up',dsp:'shoulder-press',owr:'one-arm-row',bc:'curl',te:'overhead-triceps',
 plank:'forearm-plank',hlr:'hanging-leg-raise',gs:'goblet-squat',ht:'hip-thrust',bss:'bulgarian-split-squat',
 rdl:'romanian-deadlift',cr:'standing-calf-raise',bic:'bicycle-crunch',sp:'side-plank',chin:'chin-up',
 dpu:'decline-push-up',arn:'arnold-press',bor:'bent-over-row',lat:'lateral-raise',ham:'hammer-curl',
 dead:'dead-bug',rus:'russian-twist',fsq:'front-squat',slht:'single-leg-hip-thrust',wl:'walking-lunge',
 sldl:'single-leg-deadlift',slcr:'single-leg-calf-raise',llr:'floor-leg-raise',dp:'plank-walkup',wpu:'wide-grip-pull-up',
 spu:['push-up','Descends lentement'],fp:'floor-press',owp:['one-arm-row','Marque 1 s en haut'],rf:'reverse-fly',
 oth:'overhead-triceps',cc:'concentration-curl',rc:'reverse-curl',hol:'hollow-hold',hkr:'hanging-knee-raise',
 gsp:['goblet-squat','Marque 2 s en bas'],htp:['hip-thrust','Marque 2 s en haut'],rl:'reverse-lunge',
 rdlt:['romanian-deadlift','Descends lentement'],scr:'seated-calf-raise',cru:'weighted-crunch',bd:'bird-dog',
 ir:'inverted-row',fepu:'bed-push-up',pike:'pike-push-up',bpr:'backpack-row',dia:'diamond-push-up',
 bpc:'backpack-curl',sts:'shoulder-tap',bpsq:['backpack-squat','Descends lentement'],
 slhb:'bed-hip-thrust',bpsl:'backpack-single-deadlift',slcs:'step-calf-raise'
};
// Challenge illustrations share the catalogue's pose renderer.
const airTop={...squatTop,load:null,arm:[106,49,133,48],farArm:[112,45,141,45]};
const airLow={...squatLow,load:null,arm:[120,76,145,75],farArm:[126,71,150,71]};
const pistolTop={...airTop,farLeg:[113,99,141,109,149,102]};
const pistolLow={...airLow,farLeg:[103,118,136,119,142,110]};
const rail=p=>({...p,support:[127,p.arm[3]+3,21,5]});
const frontPush=low=>low?{...pushLow,farArm:[163,130,184,139]}:{...pushTop,farArm:[149,114,165,139]};
const single=p=>({...p,farArm:[128,90,104,97]});
const highPull=pose([99,14,99,31,99,65],[70,55,70,43],[105,96,109,122,117,129],[128,55,128,43],[91,96,88,122,95,129],{bar:true,front:true});
const pressOver=pose([99,18,99,35,99,68],[80,55,75,78],[105,98,109,127,117,135],[118,55,123,78],[91,98,88,127,95,135],{front:true,support:[37,80,124,4]});
Object.assign(presets,{
 'archer':['Appui large','Décale le poids',frontPush(false),frontPush(true)],
 'one-arm-push':['Pieds écartés','Descente contrôlée',single(pushTop),single(pushLow)],
 'dead-hang':['Suspension active',null,hanging],
 'strict-pull':['Bras tendus','Menton au-dessus',hanging,pulled],
 'high-pull':['Suspension','Poitrine à la barre',hanging,highPull],
 'muscle-up':['Traction haute','Appui au-dessus',highPull,pressOver],
 'assisted-squat':['Appui stable','Descente assistée',rail(airTop),rail(airLow)],
 'air-squat':['Debout','Position basse',airTop,airLow],
 'assisted-pistol':['Appui stable','Une jambe',rail(pistolTop),rail(pistolLow)],
 'pistol':['Jambe levée','Descente contrôlée',pistolTop,pistolLow],
 'knee-plank':['Genoux au sol',null,{...forearm,leg:[62,140,34,140,25,145],farLeg:[57,138,29,138,20,144]}],
 'l-sit':['Jambes tendues',null,pose([75,52,72,71,73,113],[69,103,71,140],[109,113,144,113,155,108],[86,102,90,140],[116,108,151,108,161,103])],
 'lever':['Maintien horizontal',null,pose([48,85,64,92,109,92],[76,68,88,43],[140,92,168,92,179,96],[89,68,101,43],[143,87,171,87,181,91],{bar:true})]
});
module.exports={presets,aliases};
