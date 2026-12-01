// Local test double for window.claude. Loaded only on localhost; never published.
(function(){
  const J=o=>JSON.stringify(o);
  function answer(p){
    if(/You route requests/.test(p)){const m=p.match(/STUDENT MESSAGE: """([\s\S]*?)"""/)[1];
      if(/תרגם|translat/i.test(m))return J({action:'transform',source:'ALL',instruction:'Translate each word to Hebrew. Format: english – עברית',new_title:'מילים באנגלית - מתורגם',compact:true});
      if(/בוחן|quiz/i.test(m))return J({action:'studio',type:'quiz',focus:''});
      return J({action:'answer'})}
    if(/You are processing part/.test(p)){const part=p.split(/PART \d+:\n/)[1]||'';return part.split('\n').filter(l=>l.trim()).map(l=>l.trim()+' – תרגום').join('\n\n')}
    if(/Read this study material/.test(p))return J({summary:'הסיכום מסביר מהי פוטוסינתזה, איפה היא מתרחשת ומה משפיע על הקצב שלה.',topics:['כלורופלסט','כלורופיל','מחזור קלווין','גורם מגביל','תגובות אור'],questions:['מה תפקיד הכלורופיל?','מה קורה במחזור קלווין?','מהו גורם מגביל?']});
    if(/notebook has these sources/.test(p))return J({summary:'המחברת עוסקת ב**פוטוסינתזה**: איך צמחים הופכים אור לאנרגיה כימית ב**כלורופלסט**, בשני שלבים, ומה קובע את הקצב (**גורם מגביל**).',questions:['למה העלים ירוקים?','מה ההבדל בין שני השלבים?','איך טמפרטורה משפיעה?','מה נוצר בתגובות האור?','מהו גורם מגביל?']});
    if(/audio overview script/.test(p))return J({title:'פוטוסינתזה בעשר דקות',lines:[{s:'A',t:'ברוכים הבאים! היום מדברים על פוטוסינתזה.'},{s:'B',t:'זה התהליך שבו צמחים הופכים אור לאנרגיה כימית.'},{s:'A',t:'ואיפה זה קורה בתוך הצמח?'},{s:'B',t:'בכלורופלסט. שם יש כלורופיל, הפיגמנט הירוק שקולט אור.'}]});
    if(/whiteboard explainer/.test(p))return J({title:'פוטוסינתזה: איך צמח מכין סוכר מאור',
      passages:[{source:'ספר הביולוגיה, פרק 3',text:'פוטוסינתזה היא התהליך שבו צמחים, אצות וחלק מהחיידקים הופכים אנרגיית אור לאנרגיה כימית. בתהליך נקלטים פחמן דו-חמצני ומים, ונוצרים גלוקוז וחמצן.'},
        {source:'ספר הביולוגיה, פרק 4',text:'התהליך מתרחש בכלורופלסט, בשני שלבים: תגובות האור בתילקואיד, ומחזור קלווין בסטרומה.'}],
      segments:[
        {kind:'open',label:'פתיחה',heading:'מאיפה הצמח משיג אוכל?',passage:-1,beats:[
          {say:'תחשוב רגע, איך עץ גדל כל כך גבוה בלי לאכול בכלל?',draw:{t:'question',text:'איך עץ גדל בלי לאכול?'}},
          {say:'התשובה נמצאת באור השמש.',draw:{t:'thing',emoji:'☀️',label:'אור השמש'}},
          {say:'והאור הזה הופך לסוכר בתוך העלה.',draw:{t:'arrow',label:'הופך'}},
          {say:'בוא נראה איך זה קורה.',draw:{t:'thing',emoji:'🍃',label:'סוכר בעלה'}}]},
        {kind:'read',label:'קריאה: ההגדרה',heading:'מה זאת פוטוסינתזה?',passage:0,beats:[
          {say:'פוטוסינתזה היא התהליך שבו צמחים, אצות וחלק מהחיידקים הופכים אנרגיית אור לאנרגיה כימית. בתהליך נקלטים פחמן דו-חמצני ומים, ונוצרים גלוקוז וחמצן.',draw:null},
          {say:'שים לב לשתי מילים חשובות.',draw:{t:'quote',text:'אנרגיית אור',tone:'gold'}},
          {say:'והתוצאה שלהן.',draw:{t:'quote',text:'אנרגיה כימית',tone:'blue'}}]},
        {kind:'explain',label:'הסבר: מה נכנס ומה יוצא',heading:'מתכון של עלה',passage:0,beats:[
          {say:'המדענית תסביר לנו את המתכון.',draw:{t:'person',name:'המדענית',look:'scientist'}},
          {say:'נכנסים מים.',draw:{t:'thing',emoji:'💧',label:'מים'}},
          {say:'ונכנס גם פחמן דו חמצני מהאוויר.',draw:{t:'thing',emoji:'🌫️',label:'פחמן דו-חמצני'}},
          {say:'ומה יוצא? סוכר וחמצן, שאנחנו נושמים.',draw:{t:'card',emoji:'🍬',title:'יוצא: גלוקוז וחמצן',text:'אוכל לצמח, אוויר לנו',mark:'check'}}]},
        {kind:'summary',label:'סיכום',heading:'מה למדנו',passage:1,beats:[
          {say:'אז בקיצור, אור נכנס, וסוכר יוצא.',draw:{t:'card',emoji:'🌱',title:'אור הופך לסוכר',text:'בתוך הכלורופלסט',mark:'check'}},
          {say:'וזה קורה בשני שלבים, בתוך הכלורופלסט.',draw:{t:'quote',text:'שני שלבים',tone:'green'}}]}]});
    if(/explainer video/.test(p))return J({title:'איך צמח מכין סוכר מאור',scenes:[
      {narration:'בואו נבין איך צמח הופך אור שמש לסוכר. זה נקרא פוטוסינתזה.',visual:{type:'title',heading:'פוטוסינתזה',sub:'איך צמחים מכינים אוכל מאור',icon:'🌱'}},
      {narration:'פוטוסינתזה היא הפיכת אנרגיית אור לאנרגיה כימית. למשל, עלה של עץ תפוח עושה את זה כל היום.',visual:{type:'definition',term:'פוטוסינתזה',def:'הפיכת אנרגיית אור לאנרגיה כימית',example:'עלה של עץ תפוח',icon:'🍎'}},
      {narration:'מה הצמח צריך? ארבעה דברים פשוטים.',visual:{type:'icons',heading:'מה צריך הצמח?',items:['☀️ אור','💧 מים','🌫️ פחמן דו-חמצני','🍃 כלורופיל'],icon:'🌱'}},
      {narration:'התהליך עובר בשני שלבים. קודם תגובות האור, ואחר כך מחזור קלווין.',visual:{type:'process',heading:'שני שלבים',items:['☀️ קליטת אור','💧 פירוק מים','⚡ יצירת ATP','🍬 בניית סוכר'],icon:'⚙️'}},
      {narration:'ככל שהאור חזק יותר, הקצב עולה.',visual:{type:'chart',heading:'קצב לפי עוצמת אור',items:['חלש: 20 %','בינוני: 55 %','חזק: 90 %'],icon:'📈'}},
      {narration:'בואו נשווה בין שני השלבים.',visual:{type:'compare',heading:'אור מול קלווין',a:{h:'תגובות אור',items:['בתילקואיד','צריך אור','משחרר חמצן']},b:{h:'מחזור קלווין',items:['בסטרומה','לא צריך אור ישירות','בונה סוכר']},icon:'⚖️'}},
      {narration:'שישה מולקולות פחמן דו-חמצני הופכות למולקולת גלוקוז אחת.',visual:{type:'stat',value:'6',label:'מולקולות CO2 לכל גלוקוז',icon:'🧪'}},
      {narration:'זה מחזור: הצמח קולט, מייצר ומשחרר שוב ושוב.',visual:{type:'cycle',heading:'המחזור',items:['קליטת CO2','קיבוע','בניית סוכר','חידוש'],icon:'🔄'}},
      {narration:'הנה ציר הזמן של יום אחד בעלה.',visual:{type:'timeline',heading:'יום בעלה',items:['בוקר: האור מתחזק','צהריים: קצב שיא','ערב: האור יורד']}},
      {narration:'המושג המרכזי מתחבר לכמה רעיונות.',visual:{type:'mindmap',heading:'פוטוסינתזה',items:['אור','מים','CO2','סוכר','חמצן']}},
      {narration:'כמו שאמרו המורים: בלי אור אין חיים.',visual:{type:'quote',text:'בלי אור אין חיים על כדור הארץ',by:'מורה לביולוגיה'}},
      {narration:'לסיכום: אור נכנס, סוכר וחמצן יוצאים, והקצב תלוי בגורם המגביל.',visual:{type:'bullets',heading:'מה לזכור',items:['☀️ אור הופך לאנרגיה כימית','🔁 שני שלבים','🚦 גורם מגביל קובע קצב'],icon:'✅'}}]});
    if(/mind map/.test(p))return J({label:'פוטוסינתזה',children:[{label:'איפה',children:[{label:'כלורופלסט',children:[]},{label:'כלורופיל',children:[{label:'קולט כחול ואדום',children:[]}]}]},{label:'שלבים',children:[{label:'תגובות אור',children:[]},{label:'מחזור קלווין',children:[]}]},{label:'גורמים',children:[{label:'אור',children:[]},{label:'טמפרטורה',children:[]},{label:'CO2',children:[]}]}]});
    if(/flashcards/.test(p))return J({title:'כרטיסיות פוטוסינתזה',cards:[{q:'מהי פוטוסינתזה?',a:'הפיכת אנרגיית אור לאנרגיה כימית.'},{q:'איפה היא מתרחשת?',a:'בכלורופלסט.'},{q:'מהו גורם מגביל?',a:'הגורם שבחסר וקובע את הקצב.'}]});
    if(/multiple-choice quiz/.test(p))return J({title:'בוחן פוטוסינתזה',questions:[{q:'איפה מתרחש מחזור קלווין?',options:['בסטרומה','בגרעין','בתילקואיד','בדופן התא'],answer:0,hint:'זה החלק הנוזלי של הכלורופלסט.',explain:'מחזור קלווין מתרחש בסטרומה.'},{q:'איזה אור הכלורופיל מחזיר?',options:['אדום','כחול','ירוק','סגול'],answer:2,hint:'חשבו על צבע העלים.',explain:'הוא מחזיר ירוק ולכן העלים ירוקים.'}]});
    if(/infographic/.test(p))return J({title:'פוטוסינתזה במבט אחד',subtitle:'איך צמחים הופכים אור לסוכר',stats:[{value:'6',label:'מולקולות CO2'},{value:'2',label:'שלבים'}],sections:[{icon:'☀️',heading:'אור נקלט',text:'הכלורופיל קולט אור כחול ואדום.'},{icon:'💧',heading:'מים מתפרקים',text:'בתגובות האור משתחרר חמצן.'},{icon:'🍬',heading:'סוכר נבנה',text:'במחזור קלווין נבנה גלוקוז.'}],takeaway:'אור + מים + CO2 = סוכר + חמצן.'});
    if(/slide deck/.test(p))return J({title:'פוטוסינתזה',slides:[
      {visual:{type:'title',heading:'פוטוסינתזה',sub:'איך צמחים מכינים אוכל מאור',icon:'🌿'},notes:'פתיחה.'},
      {visual:{type:'icons',heading:'מה צריך הצמח?',items:['☀️ אור','💧 מים','🌫️ פחמן דו-חמצני','🍃 כלורופיל'],icon:'🌱'},notes:'ארבעת המרכיבים.'},
      {visual:{type:'process',heading:'שלבי התהליך',items:['☀️ קליטת אור','💧 פירוק מים','⚡ יצירת ATP','🍬 בניית סוכר'],icon:'⚙️'},notes:'צעד אחר צעד.'},
      {visual:{type:'compare',heading:'שני השלבים',a:{h:'תגובות אור',items:['📍 בתילקואיד','☀️ צריך אור','💨 משחרר חמצן']},b:{h:'מחזור קלווין',items:['📍 בסטרומה','🌙 לא צריך אור ישירות','🍬 בונה סוכר']},icon:'⚖️'},notes:'השוואה.'},
      {visual:{type:'chart',heading:'קצב לפי עוצמת אור',items:['חלש: 20 %','בינוני: 55 %','חזק: 90 %'],icon:'📈'},notes:'גרף.'},
      {visual:{type:'bullets',heading:'מה לזכור',items:['☀️ אור הופך לאנרגיה כימית','🔁 שני שלבים','🚦 גורם מגביל קובע קצב'],icon:'✅'},notes:'סיום.'}]});
    if(/data table/.test(p))return J({title:'השוואת שלבים',columns:['שלב','מיקום','תוצרים'],rows:[['תגובות אור','תילקואיד','ATP, NADPH, O2'],['מחזור קלווין','סטרומה','גלוקוז']]});
    if(/background reading/.test(p))return J([{title:'מבוא לכלורופיל',why:'מסביר את הפיגמנט',content:'כלורופיל הוא פיגמנט...'},{title:'טעות נפוצה',why:'מבהיר בלבול',content:'רבים חושבים ש...'}]);
    if(/listener calls in/.test(p))return J([{s:'B',t:'שאלה מצוינת! הכלורופיל מחזיר אור ירוק.'},{s:'A',t:'אז נחזור למה שדיברנו עליו.'}]);
    if(/research report/.test(p))return '# דוח מחקר: אקלים ופוטוסינתזה\n\nסיכום קצר.\n\n## רקע\nטקסט.';
    if(/TASK: Write/.test(p))return '# מדריך למידה: פוטוסינתזה\n\n## מושגי מפתח\n- **כלורופלסט**: האברון שבו זה קורה [1]\n- **גורם מגביל**: מה שבחסר [2]\n\n| מושג | הסבר |\n|---|---|\n| ATP | מולקולת אנרגיה |\n\n## שאלות\n1. מה תפקיד הכלורופיל?\n2. מהו מחזור קלווין?';
    return 'תשובה כללית.';
  }
  async function sample(input,opts){
    opts=opts||{};await new Promise(r=>setTimeout(r,/[?&]slow/.test(location.search)?5000:400));
    let text;
    if(Array.isArray(input))text='**פוטוסינתזה** היא התהליך שבו צמחים הופכים אור לאנרגיה כימית [1]. היא מתרחשת ב**כלורופלסט** [2].\n\n- שלב ראשון: תגובות האור [3]\n- שלב שני: מחזור קלווין [3]\n\n<<<NEXT>>>\n["מה קורה בתגובות האור?","למה העלים ירוקים?","מהו גורם מגביל?"]';
    else text=answer(String(input));
    if(opts.onText){const half=text.slice(0,Math.floor(text.length/2));opts.onText({text:half,delta:half});await new Promise(r=>setTimeout(r,300));opts.onText({text,delta:text.slice(half.length)})}
    return {text,truncated:false,modelTierApplied:'default'};
  }
  sample.json=async(input,opts)=>{const r=await sample(input,Object.assign({},opts,{onText:null}));return JSON.parse(r.text)};
  sample.limits=async()=>({maxPromptBytes:262144,images:{maxCount:5,maxInputBytes:2e7,mediaTypes:['image/jpeg','image/png']}});
  const downloads={save:async({filename,data})=>{console.log('[mock download]',filename,data&&(data.size||data.length));window.__lastDownload={filename,size:data&&(data.size||data.length)}}};
  // ?hangdb: a store that keeps writes but never confirms them (reproduces the save bug)
  const hang=/hangdb/.test(location.search);const mem={};
  const read=new Set();window.__lost=[];
  const deepFreeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);Object.values(o).forEach(deepFreeze)}return o};
  const snap=v=>v==null?v:deepFreeze(JSON.parse(JSON.stringify(v))); // like the real store: frozen copies
  const col={doc:id=>({get:async()=>{read.add(id);return {exists:!!mem[id],data:()=>snap(mem[id])}},set:d=>{if(mem[id]&&!read.has(id)){__lost.push(id)}else mem[id]=d;return new Promise(()=>{})},delete:()=>{delete mem[id];return new Promise(()=>{})}}),
    where(f,op,v){const fs=[[f,v]];const q={where(f2,o2,v2){fs.push([f2,v2]);return q},get:async()=>({docs:Object.keys(mem).filter(k=>fs.every(([a,b])=>mem[k][a]===b)).map(k=>({id:k,data:()=>snap(mem[k])}))})};return q}};
  const db={collection:()=>col};const user={id:async()=>'u_test'};
  window.__mem=mem;
  window.claude={use:async n=>{await new Promise(r=>setTimeout(r,50));return n==='sample'?sample:n==='downloads'?downloads:hang&&n==='db'?db:hang&&n==='user'?user:null}};
})();
