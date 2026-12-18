const RARITIES=[
 ['Common',0,10000,0,50,'#aab4c0'],['Rare',10000,50000,50,500,'#4da5ff'],['Epic',50000,100000,500,1000,'#b36cff'],['Legendary',100000,250000,1000,10000,'#f2b544'],['Mythical',250000,750000,10000,25000,'#fa5b8e'],['Ultra Rare',750000,1000000,25000,50000,'#44e0d2'],['Secret',1000000,5000000,50000,75000,'#f15c5c'],['Godly',5000000,25000000,75000,150000,'#ff8b35'],['Divine',25000000,100000000,150000,300000,'#fff27a'],['Transcendent',100000000,500000000,300000,750000,'#d8d0ff']
];
const CHARACTERS=[
 ['Monkey D. Luffy','Mythical','Straw Hat captain','👒'],['Roronoa Zoro','Legendary','Master swordsman','⚔️'],['Nami','Epic','Navigator','🧭'],['Usopp','Rare','Sniper','🎯'],['Sanji','Legendary','Black-leg cook','🔥'],['Tony Tony Chopper','Epic','Ship doctor','🦌'],['Nico Robin','Legendary','Archaeologist','🌺'],['Franky','Epic','Shipwright','🤖'],['Brook','Epic','Soul musician','🎻'],['Jinbe','Legendary','Helmsman','🌊'],['Portgas D. Ace','Mythical','Fire fist','🔥'],['Sabo','Mythical','Flame emperor','🔥'],['Trafalgar D. Water Law','Mythical','Surgeon of Death','⚕️'],['Eustass Kid','Legendary','Magnetic captain','🧲'],['Boa Hancock','Mythical','Pirate empress','💗'],['Dracule Mihawk','Mythical','Worlds strongest swordsman','🗡️'],['Crocodile','Legendary','Desert king','🏜️'],['Enel','Mythical','God of Skypiea','⚡'],['Rob Lucci','Legendary','Cipher Pol assassin','🐆'],['Doflamingo','Mythical','Heavenly demon','🦩'],['Kaido','Godly','Strongest creature','🐉'],['Shanks','Divine','Red-haired emperor','🟥'],['Monkey D. Dragon','Divine','Revolutionary leader','🌪️'],['Whitebeard','Divine','Worlds strongest man','🌊'],['Gol D. Roger','Transcendent','Pirate King','👑'],['Imu','Transcendent','Secret sovereign','🌑'],['Joyboy','Transcendent','Legend of the Void Century','☀️'],['Rocks D. Xebec','Divine','Legendary pirate','☠️'],['Silvers Rayleigh','Mythical','Dark King','⚔️'],['Kozuki Oden','Mythical','Wano legend','🍢'],['Yamato','Legendary','Oni princess','🐺'],['Katakuri','Mythical','Sweet commander','🍩'],['Big Mom','Godly','Emperor of the sea','🍰'],['King','Mythical','Lunarian','🪽'],['Queen','Legendary','Plague','🧪'],['Marco','Mythical','Phoenix','🪽'],['Garp','Divine','Hero of the Marines','👊'],['Kuzan','Mythical','Aokiji','❄️'],['Borsalino','Mythical','Kizaru','✨'],['Sakazuki','Mythical','Akainu','🌋'],['Fujitora','Mythical','Admiral','🌌'],['Greenbull','Legendary','Admiral','🌳'],['Buggy','Epic','Emperor clown','🤡'],['Bon Clay','Rare','Okama way','🦢'],['Perona','Rare','Ghost princess','👻'],['Killer','Epic','Massacre soldier','🎭'],['Benn Beckman','Mythical','Red Hair first mate','🔫'],['Yasopp','Legendary','Sniper','🎯'],['Lucky Roux','Legendary','Red Hair officer','🍖'],['Vivi','Rare','Alabasta princess','🌼'],['Momonosuke','Legendary','Dragon shogun','🐲'],['Otohime','Epic','Fish-man queen','🧜'],['Fisher Tiger','Legendary','Sun Pirates founder','☀️'],['Arlong','Rare','Fish-man pirate','🦈'],['Hody Jones','Epic','New Fish-Man captain','🦈'],['Caesar Clown','Epic','Mad scientist','🧫'],['King Neptune','Epic','Ryugu king','🔱'],['Kuma','Mythical','Tyrant','🐾'],['Gecko Moria','Legendary','Shadow master','🦇'],['Magellan','Mythical','Impel Down chief','☠️'],['Ivankov','Epic','Okama queen','💄'],['Smoker','Epic','White Chase','💨'],['Tashigi','Rare','Marine swordswoman','⚔️'],['Koby','Epic','Marine hero','🌸'],['Sengoku','Mythical','Buddha','🪷'],['Tsuru','Legendary','Marine strategist','🕊️'],['Don Chinjao','Epic','Happo navy','🌀'],['Cavendish','Epic','Beautiful pirate','🌹'],['Bartolomeo','Rare','Barrier man','🟩'],['Rebecca','Rare','Gladiator','🌹'],['King Riku','Rare','Dressrosa king','👑'],['Pica','Epic','Stone giant','🪨'],['Trebol','Rare','Sticky officer','🫧'],['Vergo','Epic','Fullbody haki','🦴'],['Monet','Rare','Snow woman','❄️'],['Baby 5','Rare','Weapon woman','🔫'],['Jack','Legendary','Drought','🐘'],['Ashura Doji','Legendary','Red Scabbard','👹'],['Denjiro','Legendary','Red Scabbard','🗡️'],['Kinemon','Epic','Foxfire','🔥'],['Kiku','Epic','Fallen snow','🌸'],['Raizo','Rare','Ninja','🥷'],['Inuarashi','Legendary','Duke','🐕'],['Nekomamushi','Legendary','Cat viper','🐈'],['Carrot','Epic','Mink warrior','🐇'],['Pedro','Epic','Guardian','🐆'],['King Harald','Divine','Elbaf king','🛡️'],['Loki','Divine','Prince of Elbaf','⚡'],['Dorry','Legendary','Giant warrior','🪓'],['Brogy','Legendary','Giant warrior','🪓'],['Vegapunk','Mythical','Genius scientist','🧠'],['Bonney','Legendary','Glutton','🍕'],['Urouge','Legendary','Mad monk','🙏'],['Apoo','Epic','Scratchmen','🎧'],['Hawkins','Epic','Magician','🃏'],['Drake','Legendary','X Drake','🦖'],['Blackbeard','Divine','Darkness emperor','🌑'],['Van Augur','Mythical','Warp sniper','🎯'],['Shiryu','Mythical','Rain','🗡️'],['Avalo Pizarro','Legendary','Corrupt king','🏰'],['Kuzan (Blackbeard crew)','Mythical','Ice admiral','❄️'],['Uta','Mythical','Film Red singer','🎤'],['Shiki','Divine','Golden Lion','🦁'],['Z','Mythical','Film Z admiral','🦾'],['Gild Tesoro','Mythical','Gold emperor','💰'],['Douglas Bullet','Divine','Stampede powerhouse','💥'],['Ain','Legendary','Neo Navy','🌀'],['Zephyr','Mythical','Former admiral','🦾']
];

// Additional named characters from theatrical films, TV specials and anime-original arcs.
// The roster is intentionally data-driven so it can continue to grow without changing game logic.
const EXTRA_CHARACTERS = [
 ['Woonan','Legendary','Great Gold Pirate','🏴‍☠️'],['Eldoraggo','Epic','Gold-seeking pirate captain','💰'],['Tobio','Rare','Woonan admirer','🗺️'],
 ['Bear King','Legendary','Trump Siblings leader','🧸'],['Honey Queen','Epic','Trump Siblings agent','🐝'],['General Hotdog','Epic','Trump Siblings fighter','🌭'],['Skunk One','Rare','Trump Siblings sniper','🦨'],
 ['Saga','Legendary','Cursed sword master','🗡️'],['Bismarck','Epic','Saga ally','🛡️'],['Toma','Rare','Asuka Island resident','🌸'],
 ['Gasparde','Mythical','Dead End Race pirate','🍬'],['Needless','Epic','Gasparde crew member','🦈'],['Schneider','Rare','Race competitor','🐕'],
 ['Baron Omatsuri','Mythical','Omatsuri Island baron','🎪'],['Lily Carnation','Mythical','Island guardian','🌺'],['Brief','Epic','Red Arrow pirate','🏹'],['Muchigoro','Epic','Red Arrow pirate','🪲'],['Bobby','Rare','Red Arrow pirate','🥊'],['Kerojii','Rare','Red Arrow pirate','🐸'],
 ['Dr. Rachet','Epic','Mecha Island inventor','⚙️'],['Ratchet','Epic','Mecha Island ruler','🤖'],['Hotori','Rare','Mechanical castle guard','🔩'],['Kotori','Rare','Mechanical castle guard','🔧'],
 ['Gonz','Epic','Ice Hunter leader','❄️'],['Accino','Mythical','Accino Family patriarch','🔥'],['Campacino','Epic','Accino Family member','🧊'],['Arbell','Rare','Accino Family member','🧣'],['Lil','Rare','Accino Family member','🧤'],
 ['Puzzle','Legendary','Phoenix Pirates captain','🔥'],['Gonbe','Rare','Fox squirrel companion','🐿️'],['Carmen','Rare','Chef rival','🍳'],
 ['Shuzo','Mythical','Neo Marines commander','💥'],['Kibin','Epic','Marine officer','🥋'],['Boo','Epic','Marine officer','👊'],
 ['Byrnndi World','Divine','World Pirates captain','⏳'],['Gairam','Epic','World Pirates inventor','🛠️'],['Sebastian','Epic','World Pirates fighter','🦈'],['Nayuta','Rare','World Pirates member','🧭'],
 ['Largo','Mythical','Silver Pirate captain','🦑'],['Ain','Legendary','Z-Force officer','🌀'],['Binz','Epic','Z-Force officer','🌿'],
 ['Gild Tesoro','Divine','Golden emperor','💰'],['Carina','Mythical','Singer and thief','🎤'],['Baccarat','Mythical','Good-luck woman','🍀'],['Tanaka','Epic','Glassy-glass man','🪟'],['Dice','Epic','Casino dealer','🎲'],
 ['Buena Festa','Mythical','Pirate festival promoter','🎩'],['Ann','Epic','Projection performer','✨'],['Donald Moderate','Epic','Festival announcer','🎙️'],
 ['Uta','Divine','World-famous singer','🎤'],['Gordon','Mythical','Elegia musician','🎼'],['Tot Musica','Transcendent','Demon King of music','🎶'],['Rommy','Rare','Uta childhood friend','🎧'],
 ['Ain','Legendary','Former Neo Navy officer','🌀'],['Z','Divine','Black Arm Zephyr','🦾'],
 ['Aphelandra','Rare','Kuja warrior','🌿'],['Marguerite','Rare','Kuja warrior','🌼'],['Sweet Pea','Rare','Kuja warrior','🫛'],['Gloriosa','Legendary','Elder Nyon','🌺'],
 ['Daddy Masterson','Epic','Former bounty hunter','🎯'],['Apis','Rare','Warship Island girl','🐉'],['Ryu','Legendary','Millennial dragon','🐲'],['Nelson Royale','Epic','Marine commander','⚓'],
 ['Jonathan','Mythical','G-8 vice admiral','🛡️'],['Drake','Legendary','G-8 chef','🍲'],['Shepherd','Epic','G-8 marine','🐑'],['Mekao','Rare','G-8 marine','🧢'],
 ['Zenny','Epic','Goat Island hermit','🐐'],['Tajio','Rare','Marine trainee','🍳'],['Rapanui Pasqua','Epic','Long Ring Long Land pirate','🏴‍☠️'],
 ['Kouzuki Toki','Divine','Time-time fruit user','⏳'],['Hiyori','Mythical','Oiran Komurasaki','🎎'],['Tama','Epic','Kurozumi Tama','🍡'],['Toko','Rare','Laughing girl','😊'],
 ['Kouzuki Sukiyaki','Legendary','Wano shogun','🏯'],['Shimotsuki Yasuie','Legendary','Wano daimyo','🪙'],['Kurozumi Orochi','Mythical','Wano shogun','🐍'],
 ['Kurozumi Kanjuro','Legendary','Traitor of the Scabbards','🖌️'],['Fukurokuju','Epic','Oniwabanshu leader','🧘'],['Hotei','Rare','Oniwabanshu guard','🛡️'],
 ['Charlotte Pudding','Mythical','Three-eyed chef','🍮'],['Charlotte Cracker','Mythical','Sweet commander','🍪'],['Charlotte Smoothie','Mythical','Sweet commander','🥤'],['Charlotte Oven','Legendary','Big Mom pirate','🔥'],['Charlotte Daifuku','Legendary','Big Mom pirate','🧞'],['Charlotte Perospero','Mythical','Candy minister','🍭'],
 ['Vinsmoke Judge','Mythical','Germa king','🧬'],['Reiju','Mythical','Poison pink','🦋'],['Ichiji','Legendary','Sparking Red','🔴'],['Niji','Legendary','Electric Blue','🔵'],['Yonji','Legendary','Winch Green','🟢'],
 ['Haredas','Rare','Weatheria scientist','🌤️'],['Heracles','Epic','Boin Archipelago warrior','🌳'],['Duval','Epic','Rosy Life Riders leader','🐟'],['Kamakiri','Rare','Shandian warrior','⚔️'],['Wyper','Legendary','Shandian warrior','🔥'],['Aisa','Rare','Mantra child','👂'],
 ['Ohm','Epic','Priest of Skypiea','☁️'],['Gedatsu','Epic','Priest of Skypiea','🥊'],['Shura','Epic','Priest of Skypiea','🐦'],['Satori','Epic','Priest of Skypiea','😈'],
 ['Hina','Mythical','Black Cage','⛓️'],['Jango','Rare','Marine hypnotist','🌀'],['Fullbody','Rare','Marine officer','🥊'],['Kuro','Epic','百計のクロ','🐈'],['Don Krieg','Epic','Armored pirate','🛡️'],['Gin','Epic','Man-Demon','⚔️'],['Pearl','Rare','Iron Wall','🛡️'],
 ['Mr. 1 (Daz Bones)','Legendary','Baroque Works officer','🗡️'],['Miss Doublefinger','Epic','Baroque Works officer','🌵'],['Mr. 4','Epic','Baroque Works officer','🏏'],['Miss Merry Christmas','Epic','Baroque Works officer','🐹'],['Mr. 5','Rare','Baroque Works agent','💣'],['Miss Valentine','Rare','Baroque Works agent','☂️'],['Mr. 3','Epic','Wax-clay agent','🕯️'],['Miss Goldenweek','Rare','Color-trap artist','🎨'],
 ['Wapol','Epic','Drum Island king','👑'],['Chess','Rare','Wapol guard','♟️'],['Kuromarimo','Rare','Wapol guard','🧑‍🦱'],['Dalton','Epic','Drum Kingdom guard','🦬'],
 ['Foxy','Legendary','Silver Fox pirate','🦊'],['Porche','Rare','Foxy pirate','💄'],['Hamburg','Rare','Foxy pirate','🐵'],['Capote','Rare','Foxy pirate','🐠'],['Pickles','Rare','Foxy pirate','🥒'],
 ['Aokiji','Mythical','Ice admiral','❄️'],['Oimo','Epic','Giant gatekeeper','🪓'],['Kashii','Epic','Giant gatekeeper','🪓'],['Nero','Rare','CP9 agent','🦦'],
 ['Blueno','Epic','CP9 door-door agent','🚪'],['Kaku','Mythical','CP9 giraffe agent','🦒'],['Jabra','Mythical','CP9 wolf agent','🐺'],['Fukuro','Epic','CP9 agent','🦉'],['Kumadori','Epic','CP9 agent','🎭'],
 ['Du Feld','Epic','Underworld broker','💼'],['Stussy','Mythical','Queen of the Pleasure District','💋'],['Morgans','Mythical','World Economy News president','📰'],
 ['York','Mythical','Vegapunk satellite','🍽️'],['Lilith','Mythical','Vegapunk satellite','😈'],['Shaka','Mythical','Vegapunk satellite','🤖'],['Edison','Mythical','Vegapunk satellite','💡'],['Pythagoras','Mythical','Vegapunk satellite','📐'],['Atlas','Mythical','Vegapunk satellite','💪']
];

const DEEP_ROSTER = [
 ['Figarland Shanks','Divine','Red Hair Emperor','🟥'],['Jesus Burgess','Mythical','Champion','💪'],['Laffitte','Mythical','Demon Sheriff','🦯'],['Catarina Devon','Mythical','Crescent Moon Hunter','🦊'],['Sanjuan Wolf','Godly','Colossal Battleship','🗿'],['Vasco Shot','Mythical','Heavy Drinker','🍷'],['Doc Q','Mythical','Death God','🩺'],['Stronger','Epic','Doc Q’s horse','🐎'],
 ['Jozu','Mythical','Diamond Jozu','💎'],['Thatch','Legendary','Whitebeard commander','🍳'],['Vista','Mythical','Flower Sword','🌹'],['Izo','Mythical','Whitebeard commander','🔫'],['Rakuyo','Legendary','Whitebeard commander','⛓️'],['Little Oars Jr.','Godly','Ancient giant','🗿'],['Squard','Legendary','Maelstrom Spider','🕸️'],['Whitey Bay','Legendary','Ice Witch','❄️'],
 ['Charlotte Compote','Legendary','Big Mom eldest daughter','🍑'],['Charlotte Amande','Epic','Demon Lady','🗡️'],['Charlotte Brulee','Epic','Mirror Witch','🪞'],['Charlotte Mont-d’Or','Epic','Book Minister','📚'],['Charlotte Galette','Epic','Butter Minister','🧈'],['Charlotte Flampe','Rare','Big Mom daughter','🎯'],['Pekoms','Epic','Fighting lion mink','🦁'],['Tamago','Epic','Baron Tamago','🥚'],['Streusen','Legendary','Big Mom chef','🍰'],['Kingbaum','Epic','Homonculus tree','🌳'],
 ['Page One','Legendary','Tobiroppo','🦖'],['Ulti','Mythical','Tobiroppo','💢'],['Who’s-Who','Mythical','Tobiroppo','🐈'],['Black Maria','Mythical','Tobiroppo','🕷️'],['Sasaki','Legendary','Tobiroppo','🦕'],['Holdem','Epic','Headliner','🦁'],['Babanuki','Epic','Prisoner mine warden','🐘'],['Bao Huang','Rare','Marys aide','🐿️'],['Sheepshead','Epic','Gifters headliner','🐏'],
 ['Diamante','Mythical','Hero of the Colosseum','💎'],['Sugar','Mythical','Hobby-Hobby user','🍬'],['Giolla','Epic','Art-art user','🎨'],['Lao G','Epic','Donquixote officer','👴'],['Senor Pink','Legendary','Hard-boiled fighter','👶'],['Machvise','Epic','Ton-ton user','🏋️'],['Dellinger','Epic','Fighting fish hybrid','🐟'],['Gladius','Epic','Pamu-pamu user','💥'],['Buffalo','Epic','Wheeel-wheel user','🚁'],
 ['Bepo','Epic','Heart Pirates navigator','🐻‍❄️'],['Jean Bart','Epic','Heart Pirates combatant','⚓'],['Shachi','Rare','Heart Pirates member','🦭'],['Penguin','Rare','Heart Pirates member','🐧'],['Heat','Epic','Kid Pirates member','🔥'],['Wire','Epic','Kid Pirates member','🔱'],['Capone Bege','Mythical','Gang Bege','🚬'],['Vito','Rare','Fire Tank advisor','🕶️'],['Gotti','Epic','Fire Tank fighter','🔫'],
 ['Sai','Legendary','Happo Navy leader','🥋'],['Ideo','Epic','Longarm boxer','🥊'],['Blue Gilly','Epic','Longleg fighter','🦵'],['Abdullah','Rare','Bounty hunter','🗡️'],['Jeet','Rare','Bounty hunter','⚔️'],['Leo','Epic','Tontatta warrior','🧵'],['Hajrudin','Mythical','Giant mercenary','🪓'],['Orlumbus','Legendary','Yonta Maria commander','🚢'],
 ['Sham','Rare','Black Cat pirate','🐈'],['Buchi','Rare','Black Cat pirate','🐈'],['Mohji','Rare','Buggy pirate tamer','🦁'],['Cabaji','Rare','Buggy acrobat swordsman','🎪'],['Kuroobi','Epic','Arlong pirate','🥋'],['Choo','Rare','Arlong pirate','💦'],['Hatchan','Epic','Six-sword fish-man','🐙'],['Camie','Rare','Mermaid','🧜'],['Pappag','Rare','Starfish designer','⭐'],['Shirahoshi','Mythical','Mermaid princess','🧜‍♀️'],
 ['Conis','Rare','Skypiea resident','🎵'],['Pagaya','Rare','Skypiea inventor','🛠️'],['Gan Fall','Legendary','God of Skypiea','🪽'],['Pierre','Rare','Pegasus bird','🐴'],['Braham','Epic','Shandian warrior','🔫'],['Genbo','Epic','Shandian warrior','🪓'],['Raki','Rare','Shandian warrior','🏹'],['Kalgara','Mythical','Shandian hero','⚔️'],['Mont Blanc Noland','Mythical','Liar Noland','📖'],
 ['Iceburg','Legendary','Water 7 mayor','🛠️'],['Paulie','Epic','Galley-La foreman','🪢'],['Tom','Mythical','Legendary shipwright','🚢'],['Kokoro','Rare','Train station keeper','🚂'],['Yokozuna','Epic','Frog sumo wrestler','🐸'],['Mozu','Rare','Franky Family sister','🕶️'],['Kiwi','Rare','Franky Family sister','🕶️'],['Zambai','Epic','Franky Family foreman','🔧'],
 ['Hannyabal','Legendary','Impel Down chief warden','🗝️'],['Domino','Epic','Impel Down guard','🔐'],['Saldeath','Epic','Blue Gorillas commander','🔱'],['Sadi','Epic','Impel Down jailer','🔗'],['Hacchan','Epic','Takoyaki chef','🐙'],['Mr. 9','Rare','Baroque Works agent','🎩'],['Miss Monday','Rare','Baroque Works agent','💪'],['Igaram','Epic','Alabasta royal guard','🎻'],['Pell','Legendary','Falcon guardian','🦅'],['Chaka','Epic','Jackal guardian','🐺'],['Koza','Epic','Rebel leader','🏜️'],['Nefertari Cobra','Legendary','Alabasta king','👑'],
 ['Kureha','Legendary','Witch doctor','🩺'],['Dr. Hiriluk','Epic','Quack doctor','🌸'],['Dalton','Epic','Drum Kingdom king','🦬'],['Wapol','Epic','Tin-plate king','👑'],['Kaya','Rare','Syrup Village heiress','🌼'],['Merry','Rare','Going Merry caretaker','🛠️'],['Zeff','Legendary','Red Foot','🍳'],['Patty','Rare','Baratie chef','🍽️'],['Carne','Rare','Baratie chef','🍖'],['Genzo','Epic','Cocoyasi sheriff','🧢'],['Nojiko','Rare','Nami’s sister','🍊'],['Bell-mère','Epic','Former Marine','🍊'],
 ['Kuina','Epic','Kendo prodigy','⚔️'],['Koshiro','Epic','Isshin Dojo master','🗡️'],['Makino','Rare','Foosha Village bartender','🍺'],['Curly Dadan','Epic','Mountain bandit','🏕️'],['Dogra','Rare','Dadan family bandit','🪓'],['Higuma','Rare','Bandit leader','🍶'],['Gaimon','Rare','Treasure island hermit','📦'],
 ['Butler','Legendary','Chopper’s Kingdom villain','🎩'],['Hotdog','Epic','Butler’s henchman','🌭'],['Heaby','Rare','Island animal','🐻'],['Shuraiya Bascùd','Mythical','Dead End bounty hunter','⚔️'],['Musshuru','Legendary','Mushroom fruit user','🍄'],['Indigo','Mythical','Shiki’s scientist','🧪'],['Scarlet','Epic','Shiki’s animal companion','🦁'],['Raise Max','Mythical','Stampede racer','🏎️'],['Double Down','Epic','Casino dealer','🎲'],['Rikka','Rare','Gran Tesoro resident','🌸'],['Tempo','Rare','Gran Tesoro resident','🎶'],['Eboshi','Epic','Uta fan','🎧'],['Hanagasa','Epic','Uta fan','🌺'],['Kaginote','Epic','Uta fan','🗝️'],['Romy','Rare','Uta’s childhood friend','🎼'],['Yorueka','Rare','Elegia resident','🌙'],
 ['Byojack','Epic','World Pirates member','🏴‍☠️'],['Nightin','Epic','World Pirates member','🌑'],['Shuraiya','Mythical','Bounty hunter','⚔️'],['Breed','Epic','Pet-pet fruit user','🐾'],['Caroline Masterson','Rare','Anime-original character','🎯'],['All-Hunt Grount','Mythical','Marine Rookie','💪'],['Bill','Legendary','Silver Mine boss','⛏️'],['Aveyron','Epic','Silver Mine pirate','⛏️'],['Cidre','Legendary','Cidre Guild leader','🥤'],['Gild Tesoro','Divine','Golden emperor','💰']
];
for (const c of DEEP_ROSTER) if (!CHARACTERS.some(x=>x[0]===c[0])) CHARACTERS.push(c);

for (const c of EXTRA_CHARACTERS) if (!CHARACTERS.some(x=>x[0]===c[0])) CHARACTERS.push(c);

const BOSSES=[['Crocodile',1000000],['Enel',5000000],['Rob Lucci',25000000],['Doflamingo',50000000],['Kaido',100000000],['Shanks',150000000],['Monkey D. Dragon',350000000],['Whitebeard',550000000],['Gol D. Roger',750000000],['Imu',1000000000]];
const $=id=>document.getElementById(id), fmt=n=>{if(n>=1e9)return (n/1e9).toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'B';if(n>=1e6)return (n/1e6).toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'M';if(n>=1e3)return (n/1e3).toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'k';return Math.floor(n).toLocaleString()};
let state;
function fresh(){return {berries:5000,storage:[],vault:[],discovered:[],rebirths:0,rolls:0,rollCount:0,upgrades:{storage:0,income:0,luck:0,vault:0},cards:{devilFruit:0,haki:0,luck:0,coin:0},equipped:[],bossReady:{},bossDrops:{},tutorial:true,auto:false,multiSell:false,autoSell:'',eventUntil:0,eventMult:1,created:Date.now()}}
function load(){try{state=JSON.parse(localStorage.getItem('gline-save'))||fresh()}catch{state=fresh()} }
function save(){localStorage.setItem('gline-save',JSON.stringify(state));}
function toast(t){let el=$('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function rarityInfo(r){return RARITIES.find(x=>x[0]===r)||RARITIES[0]}
function charData(name){return CHARACTERS.find(c=>c[0]===name)}
function rank(r){return RARITIES.findIndex(x=>x[0]===r)}
function calcIncome(c){return Math.floor(c.income*(1+state.upgrades.income*.05)*(1+state.rebirths*.0)+(c.mods?.coin||0))}
function totalIncome(){return state.storage.reduce((s,c)=>s+(state.equipped.includes(c.id)?calcIncome(c):0),0)}
function addBerries(n){state.berries+=Math.floor(n*(1+state.cards.coin*.05))}
function powerText(n){return fmt(n)}
function randomCharacter(forceEpic=false){let luck=(1+state.upgrades.luck*.05)*(1+state.rebirths*.25)*(Date.now()<state.eventUntil?state.eventMult:1);let roll=Math.random()*100*1/Math.max(1,luck);let weights=[48,25,13,7,3.5,1.6,.65,.18,.055,.015];let idx=0,acc=0;for(let i=0;i<weights.length;i++){acc+=weights[i];if(roll<=acc){idx=i;break}}if(forceEpic)idx=Math.max(2,idx);let r=RARITIES[idx],pool=CHARACTERS.filter(c=>c[1]===r[0]);if(!pool.length)pool=CHARACTERS.filter(c=>rank(c[1])===idx);let c=pool[Math.floor(Math.random()*pool.length)];let power=Math.floor(r[1]+Math.random()*Math.max(1,r[2]-r[1]));let income=Math.floor(r[3]+Math.random()*Math.max(1,r[4]-r[3]));return {id:crypto.randomUUID(),name:c[0],rarity:r[0],power,income,mods:{},tier:0,equipped:false}}
function portrait(c){const n=String(c.name),safe=n.replace(/&/g,'&amp;').replace(/"/g,'&quot;');return `<img class="portrait-img" data-portrait="${safe}" alt="${safe} portrait" loading="lazy" src="${API_PORTRAITS[n]||'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'90\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%231b3048\'/%3E%3Ctext x=\'50%25\' y=\'55%25\' fill=\'white\' font-size=\'12\' text-anchor=\'middle\'%3ELoading...%3C/text%3E%3C/svg%3E'}">`}
const portraitCache={};
const PORTRAIT_ALIASES={
 'Imu':'Nerona Imu','Whitebeard':'Edward Newgate','Blackbeard':'Marshall D. Teach',
 'King':'King (One Piece)','Queen':'Queen (One Piece)','Z':'Zephyr (One Piece)',
 'Kuzan':'Aokiji','Borsalino':'Kizaru','Sakazuki':'Akainu','Fujitora':'Issho',
 'Greenbull':'Aramaki','Bon Clay':'Bentham','Joyboy':'Joy Boy','Garp':'Monkey D. Garp',
 'Hiyori':'Kozuki Hiyori','Momonosuke':'Kozuki Momonosuke','Tama':'Kurozumi Tama',
 'Kiku':'Kikunojo','Kuma':'Bartholomew Kuma','Big Mom':'Charlotte Linlin',
 'Katakuri':'Charlotte Katakuri','Z':'Zephyr','Uta':'Uta (One Piece)'
};
async function loadPortraits(){
 const imgs=[...document.querySelectorAll('img[data-portrait]')];
 for(const img of imgs){
   const name=img.dataset.portrait;
   if(img.dataset.loaded==='1')continue;
   if(API_PORTRAITS[name]){img.src=API_PORTRAITS[name];img.dataset.loaded='1';img.onerror=()=>{img.dataset.loaded='';loadFandomPortrait(img,name)};continue}
   loadFandomPortrait(img,name);
 }
}
async function loadFandomPortrait(img,name){
 if(!img||img.dataset.fallbackTried==='1')return;
 if(portraitCache[name]){img.src=portraitCache[name];img.dataset.loaded='1';return}
 const cached=localStorage.getItem('portrait:'+name);
 if(cached){portraitCache[name]=cached;img.src=cached;img.dataset.loaded='1';return}
 img.dataset.fallbackTried='1';
 try{
   const title=PORTRAIT_ALIASES[name]||name;
   const url='https://onepiece.fandom.com/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=320&redirects=1&titles='+encodeURIComponent(title);
   const res=await fetch(url);if(!res.ok)return;
   const data=await res.json(),pages=data.query?.pages||{};
   const page=Object.values(pages).find(x=>x.thumbnail?.source);
   if(page?.thumbnail?.source){portraitCache[name]=page.thumbnail.source;localStorage.setItem('portrait:'+name,page.thumbnail.source);img.src=page.thumbnail.source;img.dataset.loaded='1';}
 }catch(e){/* Placeholder remains if remote portrait lookup is unavailable. */}
}

// Extended catalogue: One Piece API documents 1,393 character records over 70 pages.
// Imported entries are deduplicated against the curated canon/movie/filler roster.
const API_PORTRAITS=Object.create(null);
const CATALOG_META={status:'Loading extended character catalogue…',apiCount:0,localCount:0,errors:0};
const CHARACTER_STATS=Object.create(null);
const CHARACTER_ALIASES={
 'Edward Newgate':'Whitebeard','Newgate':'Whitebeard','Marshall D. Teach':'Blackbeard','Roronoa Zolo':'Roronoa Zoro','Nefertari Vivi':'Vivi','Monkey D. Garp':'Garp','Donquixote Doflamingo':'Doflamingo',
 'Teach':'Blackbeard','Jimbei':'Jinbe','Zolo':'Roronoa Zoro','Aokiji':'Kuzan',
 'Kizaru':'Borsalino','Akainu':'Sakazuki','Issho':'Fujitora','Aramaki':'Greenbull',
 'Bentham':'Bon Clay','Charlotte Linlin':'Big Mom','Bartholomew Kuma':'Kuma',
 'Nerona Imu':'Imu','Joy Boy':'Joyboy','Zephyr':'Z'
};
function catalogueKey(name){const canonical=CHARACTER_ALIASES[name]||name;return canonical.toLocaleLowerCase().replace(/[^a-z0-9]/g,'')}
function assignBaseStats(name,rarity){const r=RARITIES.find(x=>x[0]===rarity)||RARITIES[0],seed=stableHash(name);CHARACTER_STATS[name]={power:r[1]+seed%Math.max(1,r[2]-r[1]),income:r[3]+(seed>>>4)%Math.max(1,r[4]-r[3]),rarity:r[0]};}
function stableHash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function importedStats(record,name){
 const bounty=Number(String(record.bounty??'').replace(/[^0-9.]/g,''))||0;
 let idx;
 if(bounty>=3000000000)idx=9;else if(bounty>=1000000000)idx=8;else if(bounty>=500000000)idx=7;else if(bounty>=200000000)idx=6;else if(bounty>=100000000)idx=5;else if(bounty>=30000000)idx=4;else if(bounty>=10000000)idx=3;else if(bounty>=1000000)idx=2;else if(bounty>0)idx=1;else idx=stableHash(name)%10;
 const r=RARITIES[idx],powerBase=r[1],incomeBase=r[3];
 const seed=stableHash(name),power=powerBase+(seed%(Math.max(1,r[2]-powerBase)));
 const income=incomeBase+((seed>>>4)%(Math.max(1,r[4]-incomeBase)));
 return {rarity:r[0],power,income};
}
async function loadExtendedCatalogue(){
 CATALOG_META.localCount=CHARACTERS.length;
 const seen=new Set(),localUnique=[];
   for(const c of CHARACTERS){const key=catalogueKey(c[0]);if(!seen.has(key)){seen.add(key);localUnique.push(c);}}
   CHARACTERS.splice(0,CHARACTERS.length,...localUnique);
   for(const c of CHARACTERS)assignBaseStats(c[0],c[1]);
 try{
   let next='https://www.onepieceapi.com/api/characters?page=1',pages=0,added=0;
   while(next&&pages<100){
     const response=await fetch(next);if(!response.ok)throw new Error('Catalogue service returned '+response.status);
     const payload=await response.json();pages++;
     for(const item of (payload.data||[])){
       const name=String(item.englishName||item.romanizedName||'').trim();
       if(!name)continue;
       const key=catalogueKey(name);
       if(seen.has(key))continue;
       seen.add(key);
       const stats=importedStats(item,name);
       const role=[...(item.occupations||[]),...(item.affiliations||[])].filter(Boolean).slice(0,2).join(' · ')||'One Piece character';
       CHARACTERS.push([name,stats.rarity,role,'☠️']);CHARACTER_STATS[name]=stats;
       if(item.image&&/^https:\/\//i.test(item.image))API_PORTRAITS[name]=item.image;
       added++;
     }
     next=payload.info?.nextPage||null;
   }
   CATALOG_META.apiCount=added;CATALOG_META.status=`Extended catalogue loaded: ${CHARACTERS.length.toLocaleString()} unique entries (${added.toLocaleString()} imported).`;
 }catch(error){
   CATALOG_META.errors++;CATALOG_META.status=`Extended catalogue unavailable; using built-in roster of ${CHARACTERS.length.toLocaleString()} entries. Check your connection and reload to retry.`;
   console.warn('Extended One Piece catalogue could not load:',error);
 }
 renderIndex();loadPortraits();
}

function cardHTML(c,mode='storage'){let cls=c.rarity.replace(' ','-');return `<article class="character ${cls}" data-id="${c.id}" data-mode="${mode}"><div class="portrait ${cls}">${portrait(c)}</div><h3>${c.name}</h3><div class="rarity">${c.rarity}${c.tier?` · ${['Gold','Rainbow','Prismatic','Celestial'][Math.min(c.tier-1,3)]}`:''}</div><small>Power ${fmt(c.power)} · Income ${fmt(calcIncome(c))}/s</small><div class="numbers">${state.equipped.includes(c.id)?'<span class="equipped">● EQUIPPED</span>':'Click for actions'}</div></article>`}
function render(skipIndex=false){ $('berries').textContent='🍓 '+fmt(state.berries)+' berries';$('luckStat').textContent=((1+state.upgrades.luck*.05)*(1+state.rebirths*.25)*(Date.now()<state.eventUntil?state.eventMult:1)).toFixed(2)+'x';$('incomeStat').textContent=fmt(totalIncome());$('streakStat').textContent=(state.rollCount%10)+'/10';$('rebirthStat').textContent=state.rebirths;$('storageCount').textContent=`${state.storage.length} / ${20+state.upgrades.storage*10} spaces`;$('vaultCount').textContent=`${state.vault.length} / ${1+state.upgrades.vault} spaces`;
 if(!skipIndex)renderIndex();$('storageGrid').innerHTML=state.storage.length?state.storage.map(c=>cardHTML(c)).join(''):'<div class="empty">No characters yet. Head to Roll!</div>';$('vaultGrid').innerHTML=state.vault.length?state.vault.map(c=>cardHTML(c,'vault')).join(''):'<div class="empty">Your protected legends will be stored here.</div>';renderShop();renderBosses();loadPortraits();save();}
function renderIndex(){let s=[...CHARACTERS];let sort=$('sortIndex')?.value||'power';s.sort((a,b)=>{let ca=state.storage.concat(state.vault).find(x=>x.name===a[0]),cb=state.storage.concat(state.vault).find(x=>x.name===b[0]);if(sort==='rarity')return rank(b[1])-rank(a[1]);if(sort==='income')return rarityInfo(b[1])[4]-rarityInfo(a[1])[4];return rarityInfo(b[1])[2]-rarityInfo(a[1])[2]});const head=$('indexGrid')?.parentElement?.querySelector('.section-head p');if(head)head.textContent=`${CATALOG_META.status} · ${state.discovered.length} discovered`;$('indexGrid').innerHTML=s.map(c=>{let owned=state.discovered.includes(c[0]);let cls=c[1].replace(' ','-');const stats=CHARACTER_STATS[c[0]]||{power:rarityInfo(c[1])[1],income:rarityInfo(c[1])[3]};return `<article class="character ${cls}"><div class="portrait ${cls}">${portrait({name:c[0]})}</div><h3>${owned?c[0]:'Undiscovered'}</h3><div class="rarity">${c[1]}</div><small>${owned?c[2]:'???'}</small><div class="numbers">Base power ${fmt(stats.power)} · ${fmt(stats.income)}/s</div><div class="numbers">${owned?'Discovered ✓':'Discover to reveal'}</div></article>`}).join('')}
function renderShop(){let items=[['storage','Storage Space','+10 storage spaces',5000+state.upgrades.storage*5000],['income','Income Boost','+5% character income',10000+state.upgrades.income*10000],['luck','Luck Boost','+5% roll luck',15000+state.upgrades.luck*15000],['vault','Vault Storage','+1 protected vault space',25000+state.upgrades.vault*25000]];$('upgradeShop').innerHTML=items.map(x=>`<div class="shop-item"><h3>${x[1]}</h3><p>${x[2]}</p><b>${fmt(x[3])} berries</b><p>Owned: ${state.upgrades[x[0]]}</p><button onclick="buyUpgrade('${x[0]}',${x[3]})">Purchase</button></div>`).join('');let cardNames=[['devilFruit','Devil Fruit'],['haki','Haki'],['luck','Luck card'],['coin','Coin boost']];$('upgradeCards').innerHTML=cardNames.map(x=>`<div class="shop-item"><h3>${x[1]}</h3><p>Collected: ${state.cards[x[0]]||0}</p><small>Boss rewards can grant this upgrade card.</small></div>`).join('')}
function renderBosses(){$('bossGrid').innerHTML=BOSSES.map((b,i)=>{let ready=state.bossReady[i]||0,remain=Math.max(0,ready-Date.now());let pool=state.bossDrops[i]||['Devil Fruit · rare','Haki · rare','Luck boost','Coin boost','Berry cache'];return `<div class="boss"><h3>${b[0]}</h3><p>Required power: ${fmt(b[1])}</p><p>Possible rewards: ${pool.join(', ')}</p><button ${remain>0?'disabled':''} onclick="fightBoss(${i})">${remain>0?'Respawns in '+Math.ceil(remain/1000)+'s':'Fight boss'}</button></div>`}).join('')}
async function rollOne(){if(state.berries<1000){toast('Not enough berries!');return}if(state.storage.length>=20+state.upgrades.storage*10){toast('Storage full!');return}state.berries-=1000;state.rolls++;state.rollCount++;let force=state.rollCount%10===0;let c=randomCharacter(force);let stage=$('rollStage');stage.classList.add('rolling');stage.innerHTML='<div class="question">✦</div><p>Searching the Grand Line...</p>';let delay=rank(c.rarity)>=6?5000:700;await new Promise(r=>setTimeout(r,delay));stage.classList.remove('rolling');stage.classList.add('reveal');stage.innerHTML=`<div class="portrait ${c.rarity.replace(' ','-')}">${portrait(c)}</div><h2>${c.name}</h2><b>${c.rarity}</b><p>Power ${fmt(c.power)} · Income ${fmt(c.income)}/s</p>`;if(!state.discovered.includes(c.name)){state.discovered.push(c.name);addBerries(250+rank(c.rarity)*250);toast('NEW CHARACTER! Index reward claimed.')}if(state.autoSell&&rank(c.rarity)<rank(state.autoSell)){addBerries(Math.floor(c.income*.25));toast(c.name+' auto-sold.')}else state.storage.push(c);$('eventText').textContent=force?'10-roll guarantee activated: Epic or higher!':'';render();}
async function rollMulti(){if(state.rebirths<3){toast('Multi Roll unlocks at 3 rebirths.');return}for(let i=0;i<3;i++)await rollOne()}
function buyUpgrade(k,cost){if(state.berries<cost){toast('Not enough berries');return}state.berries-=cost;state.upgrades[k]++;render();toast('Upgrade purchased!')}
function sellCard(id){let i=state.storage.findIndex(c=>c.id===id);if(i<0)return;let c=state.storage[i];if(state.equipped.includes(id)){state.equipped=state.equipped.filter(x=>x!==id)}addBerries(Math.floor(c.income*.25));state.storage.splice(i,1);render()}
function craft(){let groups={};state.storage.forEach(c=>{let key=c.name+'|'+c.rarity+'|'+c.tier+'|'+JSON.stringify(c.mods||{});(groups[key]??=[]).push(c)});let made=0;for(let ids of Object.values(groups)){while(ids.length>=3){let trio=ids.splice(0,3);let indices=trio.map(c=>state.storage.findIndex(x=>x.id===c.id)).sort((a,b)=>b-a);indices.forEach(i=>{if(i>=0)state.storage.splice(i,1)});let c=trio[0];c.id=crypto.randomUUID();c.tier++;c.power=Math.floor(c.power*1.5);c.income=Math.floor(c.income*1.5);state.storage.push(c);made++;}}render();toast(made?`Crafted ${made} upgraded card(s)!`:'Need 3 matching duplicates to craft.')}
function equipBest(){state.equipped=[];[...state.storage].sort((a,b)=>calcIncome(b)-calcIncome(a)).slice(0,Math.min(10,state.storage.length)).forEach(c=>state.equipped.push(c.id));render();toast('Best earners equipped!')}
function fightBoss(i){let b=BOSSES[i];let power=state.storage.filter(c=>state.equipped.includes(c.id)).reduce((s,c)=>s+c.power,0);if(power<b[1]){toast('Your equipped team needs more power.');return}state.bossReady[i]=Date.now()+300000;let difficulty=i+1;let choices=['Devil Fruit','Haki','Luck boost','Coin boost','Berry cache'];let reward=choices[Math.floor(Math.random()*choices.length)];let chance=Math.min(.35,.025+difficulty*.025);if(reward==='Devil Fruit'&&Math.random()<chance){state.cards.devilFruit++;toast('Boss reward: Devil Fruit card!')}else if(reward==='Haki'&&Math.random()<chance*1.4){state.cards.haki++;toast('Boss reward: Haki card!')}else if(reward==='Luck boost'){state.cards.luck++;state.upgrades.luck++;toast('Boss reward: Luck boost!')}else if(reward==='Coin boost'){state.cards.coin++;toast('Boss reward: Coin boost!')}else{addBerries(10000*difficulty);toast('Boss reward: Berry cache!')}state.bossDrops[i]=['Devil Fruit · '+(chance*100).toFixed(1)+'%','Haki · '+(chance*140).toFixed(1)+'%','Luck boost','Coin boost','Berry cache'];render()}
function rebirth(){let cost=1000000*Math.pow(2,state.rebirths);if(state.berries<cost){toast('Need '+fmt(cost)+' berries to rebirth.');return}if(!confirm('Rebirth will reset berries, storage, upgrades and progress outside your vault. Continue?'))return;state.berries=5000;state.storage=[];state.discovered=[];state.equipped=[];state.upgrades={storage:0,income:0,luck:0,vault:0};state.rollCount=0;state.rebirths++;render();toast('Rebirth complete! Permanent +25% luck.')}
function saveCode(){let payload=btoa(unescape(encodeURIComponent(JSON.stringify(state)))).replace(/=/g,'');let code='GL'+payload.slice(0,26);return code.slice(0,30)}
// Save codes use compact, self-contained data in local browser storage. A short share code maps to a locally saved snapshot.
function makeCode(){let code='GL'+Array.from({length:24},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');localStorage.setItem('code-'+code,JSON.stringify(state));return code}
function doLoad(code){let raw=localStorage.getItem('code-'+code.trim());if(!raw){$('menuMsg').textContent='Save code not found on this browser. Codes are local to this browser in this starter build.';return}try{state=JSON.parse(raw);render();$('menu').classList.remove('show');toast('Game loaded!')}catch{$('menuMsg').textContent='Invalid save code.'}}
function mainMenu(){ $('menu').classList.add('show');$('returnGame').style.display=localStorage.getItem('gline-save')?'inline-block':'none'}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')});
$('rollBtn').onclick=rollOne;$('multiBtn').onclick=rollMulti;$('autoBtn').onclick=()=>{if(state.rebirths<1){toast('Auto Roll unlocks at 1 rebirth.');return}state.auto=!state.auto;$('autoBtn').textContent=state.auto?'STOP AUTO ROLL':'AUTO ROLL: ON';if(state.auto)autoLoop()};async function autoLoop(){while(state.auto){await rollOne();await new Promise(r=>setTimeout(r,400));}}
$('equipBestBtn').onclick=equipBest;$('rebirthBtn').onclick=rebirth;$('multiCraftBtn').onclick=craft;$('multiSellBtn').onclick=()=>{state.multiSell=!state.multiSell;$('multiSellBtn').textContent='Multi sell: '+(state.multiSell?'ON':'OFF');toast(state.multiSell?'Click characters to sell them.':'Multi sell off.')};
document.addEventListener('click',e=>{let card=e.target.closest('.character[data-id]');if(!card)return;let id=card.dataset.id,mode=card.dataset.mode;if(mode==='vault'){let i=state.vault.findIndex(c=>c.id===id);if(i>=0&&state.storage.length<20+state.upgrades.storage*10)state.storage.push(...state.vault.splice(i,1));render();return}if(card.closest('#storageGrid')){if(state.multiSell){sellCard(id);return}if(state.equipped.includes(id))state.equipped=state.equipped.filter(x=>x!==id);else state.equipped.push(id);render();}});
$('sortIndex').onchange=renderIndex;$('menuBtn').onclick=mainMenu;$('newGame').onclick=()=>{if(confirm('Start a new game? Current progress will be replaced.')){state=fresh();render();$('menu').classList.remove('show');toast('New voyage started!')}};$('returnGame').onclick=()=>$('menu').classList.remove('show');$('closeMenu').onclick=()=>$('menu').classList.remove('show');$('tutorialBtn').onclick=()=>$('tutorial').classList.add('show');$('skipTutorial').onclick=()=>$('tutorial').classList.remove('show');$('loadBtn').onclick=()=>doLoad($('loadCode').value);$('menuBtn').title='Save a code from the main menu using the save button below';
let saveButton=document.createElement('button');saveButton.textContent='Create save code';saveButton.onclick=()=>{let c=makeCode();$('menuMsg').textContent='Your save code: '+c+' (copy it and keep it safe)';navigator.clipboard?.writeText(c).catch(()=>{});};$('menu .modal').appendChild(saveButton);
load();render();loadExtendedCatalogue();if(state.tutorial){$('tutorial').classList.add('show');state.tutorial=false;save()}
setInterval(()=>{let inc=totalIncome();if(inc)addBerries(inc);if(Date.now()%7200000<1000){state.eventUntil=Date.now()+300000;state.eventMult=Math.random()<.5?2:5;$('eventText').textContent='EVENT: '+state.eventMult+'x luck for 5 minutes!'}render(true);},1000);
