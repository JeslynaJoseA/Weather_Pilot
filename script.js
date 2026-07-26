let UNIT = "C";

function toDisplayTemp(c){
  return UNIT === "F" ? Math.round(c * 9 / 5 + 32) : Math.round(c);
}
function unitSuffix(){
  return UNIT === "F" ? "\u00b0F" : "\u00b0C";
}

function liveDateStr(lon){ 
  const offsetHours = Math.round(lon / 15);
  const now = new Date();
  const utcMillis = now.getTime() + (now.getTimezoneOffset() * 60000);
  const localMillis = utcMillis + offsetHours * 3600000;
  return new Date(localMillis).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const DATASET = [
  { city:"Mumbai", country:"India", lat:19.076, lon:72.8777, temp:27, high:30, low:27, precip:65, cond:"Mostly cloudy", isDay:false, aliases:["mumbai","bombay"] },
  { city:"New Delhi", country:"India", lat:28.6139, lon:77.209, temp:28, high:33, low:28, precip:45, cond:"Partly cloudy", isDay:false, aliases:["delhi","new delhi","india"] },
  { city:"Berlin", country:"Germany", lat:52.52, lon:13.405, temp:18, high:29, low:13, precip:5, cond:"Partly cloudy", isDay:false, aliases:["berlin","germany"] },
  { city:"Anchorage", country:"Alaska, USA", lat:61.2181, lon:-149.9003, temp:18, high:19, low:11, precip:10, cond:"Mostly cloudy", isDay:true, aliases:["anchorage","alaska"] },
  { city:"Miami", country:"Florida, USA", lat:25.7617, lon:-80.1918, temp:30, high:31, low:27, precip:70, cond:"Light thunderstorms and rain", isDay:true, aliases:["miami","florida"] },
  { city:"Harare", country:"Zimbabwe", lat:-17.8252, lon:31.0335, temp:9, high:22, low:7, precip:10, cond:"Clear", isDay:false, aliases:["harare","zimbabwe"] },
  { city:"Ottawa", country:"Canada", lat:45.4215, lon:-75.6972, temp:28, high:29, low:15, precip:10, cond:"Partly sunny", isDay:true, aliases:["ottawa"] },
  { city:"Washington, D.C.", country:"United States", lat:38.9072, lon:-77.0369, temp:27, high:28, low:20, precip:10, cond:"Mostly sunny", isDay:true, aliases:["washington","washington dc","washington, d.c.","dc"] },
  { city:"Mexico City", country:"Mexico", lat:19.4326, lon:-99.1332, temp:25, high:25, low:14, precip:20, cond:"Partly sunny", isDay:true, aliases:["mexico city","mexico"] },
  { city:"London", country:"United Kingdom", lat:51.5074, lon:-0.1278, temp:21, high:29, low:17, precip:10, cond:"Partly cloudy", isDay:false, aliases:["london","uk","united kingdom","england"] },
  { city:"Paris", country:"France", lat:48.8566, lon:2.3522, temp:21, high:30, low:16, precip:10, cond:"Clear with periodic clouds", isDay:false, aliases:["paris","france"] },
  { city:"Sydney", country:"Australia", lat:-33.8688, lon:151.2093, temp:13, high:17, low:11, precip:0, cond:"Sunny", isDay:true, aliases:["sydney","australia"] },
  { city:"Cairo", country:"Egypt", lat:30.0444, lon:31.2357, temp:28, high:41, low:26, precip:0, cond:"Clear", isDay:false, aliases:["cairo","egypt"] },
  { city:"Nairobi", country:"Kenya", lat:-1.2921, lon:36.8219, temp:17, high:24, low:15, precip:10, cond:"Mostly cloudy", isDay:false, aliases:["nairobi","kenya"] },
  { city:"Moscow", country:"Russia", lat:55.7558, lon:37.6173, temp:15, high:22, low:14, precip:25, cond:"Cloudy", isDay:false, aliases:["moscow","russia"] },
  { city:"S\u00e3o Paulo", country:"Brazil", lat:-23.5505, lon:-46.6333, temp:16, high:21, low:14, precip:20, cond:"Partly cloudy", isDay:false, aliases:["sao paulo","s\u00e3o paulo","brazil"] },
  { city:"Buenos Aires", country:"Argentina", lat:-34.6037, lon:-58.3816, temp:13, high:14, low:10, precip:10, cond:"Cloudy", isDay:false, aliases:["buenos aires","argentina"] },
  { city:"Lagos", country:"Nigeria", lat:6.5244, lon:3.3792, temp:26, high:29, low:25, precip:25, cond:"Cloudy", isDay:false, aliases:["lagos","nigeria"] },
  { city:"Dubai", country:"United Arab Emirates", lat:25.2048, lon:55.2708, temp:34, high:37, low:33, precip:0, cond:"Clear with periodic clouds", isDay:false, aliases:["dubai","uae","united arab emirates"] },
  { city:"Bangkok", country:"Thailand", lat:13.7563, lon:100.5018, temp:28, high:35, low:28, precip:95, cond:"Cloudy", isDay:false, aliases:["bangkok","thailand"] },
  { city:"Rome", country:"Italy", lat:41.9028, lon:12.4964, temp:25, high:31, low:21, precip:5, cond:"Partly cloudy", isDay:false, aliases:["rome","italy"] },
  { city:"Madrid", country:"Spain", lat:40.4168, lon:-3.7038, temp:22, high:28, low:17, precip:0, cond:"Clear", isDay:false, aliases:["madrid","spain"] },
  { city:"New York", country:"United States", lat:40.7128, lon:-74.006, temp:25, high:27, low:19, precip:0, cond:"Sunny", isDay:true, aliases:["new york","nyc","united states","usa","america"] },
  { city:"Los Angeles", country:"United States", lat:34.0522, lon:-118.2437, temp:29, high:30, low:21, precip:10, cond:"Partly sunny", isDay:true, aliases:["los angeles","la"] },
  { city:"Toronto", country:"Canada", lat:43.6532, lon:-79.3832, temp:23, high:24, low:19, precip:20, cond:"Cloudy", isDay:true, aliases:["toronto"] },
  { city:"Chicago", country:"United States", lat:41.8781, lon:-87.6298, temp:26, high:26, low:20, precip:20, cond:"Cloudy", isDay:true, aliases:["chicago"] },
  { city:"Singapore", country:"Singapore", lat:1.3521, lon:103.8198, temp:27, high:30, low:27, precip:70, cond:"Cloudy", isDay:false, aliases:["singapore"] },
  { city:"Johannesburg", country:"South Africa", lat:-26.2041, lon:28.0473, temp:8, high:20, low:5, precip:0, cond:"Clear", isDay:false, aliases:["johannesburg","south africa"] },
  { city:"Kabul", country:"Afghanistan", lat:34.5553, lon:69.2075, temp:20, high:29, low:20, precip:35, cond:"Clear with periodic clouds", isDay:false, aliases:["kabul","afghanistan"] },
  { city:"Tirana", country:"Albania", lat:41.3275, lon:19.8187, temp:17, high:28, low:14, precip:0, cond:"Clear", isDay:false, aliases:["tirana","albania"] },
  { city:"Vienna", country:"Austria", lat:48.2082, lon:16.3738, temp:21, high:29, low:15, precip:10, cond:"Clear", isDay:false, aliases:["vienna","austria"] },
  { city:"Brussels", country:"Belgium", lat:50.8503, lon:4.3517, temp:19, high:28, low:14, precip:5, cond:"Clear with periodic clouds", isDay:false, aliases:["brussels","belgium"] },
  { city:"Dhaka", country:"Bangladesh", lat:23.8103, lon:90.4125, temp:29, high:34, low:28, precip:45, cond:"Clear with periodic clouds", isDay:false, aliases:["dhaka","bangladesh"] },
  { city:"Warsaw", country:"Poland", lat:52.2297, lon:21.0122, temp:17, high:25, low:15, precip:20, cond:"Clear", isDay:false, aliases:["warsaw","poland"] },
  { city:"Amsterdam", country:"Netherlands", lat:52.3676, lon:4.9041, temp:19, high:25, low:17, precip:10, cond:"Mostly cloudy", isDay:false, aliases:["amsterdam","netherlands","holland"] },
  { city:"Stockholm", country:"Sweden", lat:59.3293, lon:18.0686, temp:16, high:19, low:15, precip:25, cond:"Cloudy", isDay:false, aliases:["stockholm","sweden"] },
  { city:"Bern", country:"Switzerland", lat:46.948, lon:7.4474, temp:20, high:30, low:15, precip:20, cond:"Cloudy", isDay:false, aliases:["bern","switzerland"] },
  { city:"Ankara", country:"Turkey", lat:39.9334, lon:32.8597, temp:14, high:18, low:13, precip:75, cond:"Cloudy", isDay:false, aliases:["ankara","turkey","turkiye"] },
  { city:"Manila", country:"Philippines", lat:14.5995, lon:120.9842, temp:27, high:30, low:26, precip:65, cond:"Cloudy", isDay:true, aliases:["manila","philippines"] },
  { city:"Jakarta", country:"Indonesia", lat:-6.2088, lon:106.8456, temp:23, high:33, low:23, precip:10, cond:"Cloudy", isDay:false, aliases:["jakarta","indonesia"] },
  { city:"Islamabad", country:"Pakistan", lat:33.6844, lon:73.0479, temp:26, high:28, low:25, precip:65, cond:"Clear with periodic clouds", isDay:false, aliases:["islamabad","pakistan"] },
  { city:"Riyadh", country:"Saudi Arabia", lat:24.7136, lon:46.6753, temp:33, high:43, low:31, precip:0, cond:"Clear", isDay:false, aliases:["riyadh","saudi arabia"] },
  { city:"Jerusalem", country:"Israel", lat:31.7683, lon:35.2137, temp:24, high:33, low:21, precip:0, cond:"Clear", isDay:false, aliases:["jerusalem","israel"] },
  { city:"Baghdad", country:"Iraq", lat:33.3152, lon:44.3661, temp:32, high:44, low:30, precip:0, cond:"Clear", isDay:false, aliases:["baghdad","iraq"] },
  { city:"Kyiv", country:"Ukraine", lat:50.4501, lon:30.5234, temp:16, high:25, low:14, precip:15, cond:"Clear with periodic clouds", isDay:false, aliases:["kyiv","kiev","ukraine"] },
  { city:"Lisbon", country:"Portugal", lat:38.7223, lon:-9.1393, temp:21, high:26, low:19, precip:5, cond:"Clear", isDay:false, aliases:["lisbon","portugal"] },
  { city:"Athens", country:"Greece", lat:37.9838, lon:23.7275, temp:22, high:28, low:20, precip:20, cond:"Clear", isDay:false, aliases:["athens","greece"] },
  { city:"Oslo", country:"Norway", lat:59.9139, lon:10.7522, temp:13, high:17, low:11, precip:40, cond:"Partly cloudy", isDay:false, aliases:["oslo","norway"] },
  { city:"Copenhagen", country:"Denmark", lat:55.6761, lon:12.5683, temp:17, high:21, low:16, precip:20, cond:"Light rain", isDay:false, aliases:["copenhagen","denmark"] },
  { city:"Helsinki", country:"Finland", lat:60.1699, lon:24.9384, temp:17, high:19, low:16, precip:35, cond:"Cloudy", isDay:false, aliases:["helsinki","finland"] },
  { city:"Dublin", country:"Ireland", lat:53.3498, lon:-6.2603, temp:18, high:20, low:15, precip:20, cond:"Cloudy", isDay:false, aliases:["dublin","ireland"] },
  { city:"Wellington", country:"New Zealand", lat:-41.2866, lon:174.7756, temp:7, high:9, low:4, precip:25, cond:"Partly sunny", isDay:true, aliases:["wellington","new zealand"] },
  { city:"Santiago", country:"Chile", lat:-33.4489, lon:-70.6693, temp:13, high:15, low:12, precip:50, cond:"Cloudy", isDay:false, aliases:["santiago","chile"] },
  { city:"Lima", country:"Peru", lat:-12.0464, lon:-77.0428, temp:25, high:27, low:19, precip:0, cond:"Mostly sunny", isDay:true, aliases:["lima","peru"] },
  { city:"Bogot\u00e1", country:"Colombia", lat:4.711, lon:-74.0721, temp:17, high:20, low:12, precip:35, cond:"Sunny", isDay:true, aliases:["bogota","bogot\u00e1","colombia"] },
  { city:"Caracas", country:"Venezuela", lat:10.4806, lon:-66.9036, temp:25, high:28, low:21, precip:65, cond:"Light rain", isDay:false, aliases:["caracas","venezuela"] },
  { city:"Port-au-Prince", country:"Haiti", lat:18.5944, lon:-72.3074, temp:32, high:35, low:25, precip:10, cond:"Partly sunny", isDay:true, aliases:["port-au-prince","haiti"] },
  { city:"Kingston", country:"Jamaica", lat:17.9712, lon:-76.7936, temp:31, high:33, low:25, precip:55, cond:"Scattered thunderstorms", isDay:true, aliases:["kingston","jamaica"] },
  { city:"Rabat", country:"Morocco", lat:34.0209, lon:-6.8416, temp:21, high:24, low:19, precip:5, cond:"Clear", isDay:false, aliases:["rabat","morocco"] },
  { city:"Algiers", country:"Algeria", lat:36.7538, lon:3.0588, temp:26, high:35, low:25, precip:20, cond:"Mostly cloudy", isDay:false, aliases:["algiers","algeria"] },
  { city:"Tunis", country:"Tunisia", lat:36.8065, lon:10.1815, temp:31, high:40, low:28, precip:5, cond:"Cloudy", isDay:false, aliases:["tunis","tunisia"] },
  { city:"Accra", country:"Ghana", lat:5.6037, lon:-0.187, temp:25, high:29, low:24, precip:20, cond:"Cloudy", isDay:false, aliases:["accra","ghana"] },
  { city:"Dakar", country:"Senegal", lat:14.7167, lon:-17.4677, temp:28, high:31, low:26, precip:25, cond:"Light rain", isDay:false, aliases:["dakar","senegal"] },
  { city:"Addis Ababa", country:"Ethiopia", lat:9.03, lon:38.74, temp:15, high:19, low:14, precip:65, cond:"Cloudy", isDay:false, aliases:["addis ababa","ethiopia"] },
  { city:"Dodoma", country:"Tanzania", lat:-6.163, lon:35.7516, temp:18, high:28, low:16, precip:10, cond:"Clear", isDay:false, aliases:["dodoma","tanzania"] },
  { city:"Kampala", country:"Uganda", lat:0.3476, lon:32.5825, temp:20, high:28, low:19, precip:25, cond:"Partly cloudy", isDay:false, aliases:["kampala","uganda"] },
  { city:"Luanda", country:"Angola", lat:-8.8383, lon:13.2344, temp:21, high:25, low:20, precip:20, cond:"Mostly cloudy", isDay:false, aliases:["luanda","angola"] },
  { city:"Maputo", country:"Mozambique", lat:-25.9692, lon:32.5732, temp:18, high:23, low:17, precip:0, cond:"Clear", isDay:false, aliases:["maputo","mozambique"] },
  { city:"Antananarivo", country:"Madagascar", lat:-18.8792, lon:47.5079, temp:10, high:25, low:9, precip:0, cond:"Partly cloudy", isDay:false, aliases:["antananarivo","madagascar"] },
  { city:"Colombo", country:"Sri Lanka", lat:6.9271, lon:79.8612, temp:28, high:31, low:28, precip:35, cond:"Scattered thunderstorms", isDay:false, aliases:["colombo","sri lanka"] },
  { city:"Kathmandu", country:"Nepal", lat:27.7172, lon:85.324, temp:22, high:28, low:21, precip:65, cond:"Cloudy", isDay:false, aliases:["kathmandu","nepal"] },
  { city:"Kuala Lumpur", country:"Malaysia", lat:3.139, lon:101.6869, temp:25, high:31, low:25, precip:35, cond:"Mostly cloudy", isDay:true, aliases:["kuala lumpur","malaysia"] },
  { city:"Taipei", country:"Taiwan", lat:25.033, lon:121.5654, temp:28, high:32, low:26, precip:10, cond:"Mostly cloudy", isDay:true, aliases:["taipei","taiwan"] },
  { city:"Ulaanbaatar", country:"Mongolia", lat:47.8864, lon:106.9057, temp:21, high:30, low:17, precip:10, cond:"Mostly cloudy", isDay:true, aliases:["ulaanbaatar","mongolia"] },
  { city:"Astana", country:"Kazakhstan", lat:51.1694, lon:71.4491, temp:12, high:27, low:12, precip:0, cond:"Sunny", isDay:true, aliases:["astana","kazakhstan"] },
  { city:"Tashkent", country:"Uzbekistan", lat:41.2995, lon:69.2401, temp:22, high:37, low:22, precip:0, cond:"Clear", isDay:false, aliases:["tashkent","uzbekistan"] },
  { city:"Baku", country:"Azerbaijan", lat:40.4093, lon:49.8671, temp:28, high:33, low:27, precip:0, cond:"Clear", isDay:false, aliases:["baku","azerbaijan"] },
  { city:"Tbilisi", country:"Georgia", lat:41.7151, lon:44.8271, temp:22, high:31, low:21, precip:0, cond:"Clear", isDay:false, aliases:["tbilisi","georgia"] },
  { city:"Yerevan", country:"Armenia", lat:40.1792, lon:44.4991, temp:24, high:37, low:22, precip:0, cond:"Clear", isDay:false, aliases:["yerevan","armenia"] },
  { city:"Minsk", country:"Belarus", lat:53.9006, lon:27.559, temp:13, high:22, low:12, precip:25, cond:"Partly cloudy", isDay:false, aliases:["minsk","belarus"] },
  { city:"Bucharest", country:"Romania", lat:44.4268, lon:26.1025, temp:17, high:26, low:15, precip:15, cond:"Clear with periodic clouds", isDay:false, aliases:["bucharest","romania"] },
  { city:"Sofia", country:"Bulgaria", lat:42.6977, lon:23.3219, temp:14, high:24, low:12, precip:5, cond:"Clear", isDay:false, aliases:["sofia","bulgaria"] },
  { city:"Bangalore", country:"India", lat:12.9716, lon:77.5946, temp:26, high:28, low:22, precip:45, cond:"Cloudy", isDay:true, aliases:["bangalore","bengaluru"] },
  { city:"Munich", country:"Germany", lat:48.1351, lon:11.582, temp:18, high:31, low:11, precip:10, cond:"Partly sunny", isDay:true, aliases:["munich"] },
  { city:"Manchester", country:"United Kingdom", lat:53.4808, lon:-2.2426, temp:17, high:20, low:16, precip:25, cond:"Light rain", isDay:true, aliases:["manchester"] },
  { city:"Marseille", country:"France", lat:43.2965, lon:5.3698, temp:21, high:29, low:21, precip:35, cond:"Sunny", isDay:true, aliases:["marseille"] },
  { city:"Rio de Janeiro", country:"Brazil", lat:-22.9068, lon:-43.1729, temp:20, high:23, low:19, precip:10, cond:"Mostly cloudy", isDay:false, aliases:["rio de janeiro","rio"] },
  { city:"Melbourne", country:"Australia", lat:-37.8136, lon:144.9631, temp:15, high:15, low:9, precip:20, cond:"Mostly cloudy", isDay:true, aliases:["melbourne"] },
  { city:"Vancouver", country:"Canada", lat:49.2827, lon:-123.1207, temp:17, high:19, low:16, precip:35, cond:"Cloudy", isDay:false, aliases:["vancouver"] },
  { city:"Saint Petersburg", country:"Russia", lat:59.9311, lon:30.3609, temp:18, high:25, low:14, precip:20, cond:"Sunny", isDay:true, aliases:["saint petersburg","st petersburg"] },
  { city:"Milan", country:"Italy", lat:45.4642, lon:9.19, temp:22, high:31, low:21, precip:10, cond:"Mostly cloudy", isDay:true, aliases:["milan"] },
  { city:"Barcelona", country:"Spain", lat:41.3851, lon:2.1734, temp:22, high:30, low:22, precip:25, cond:"Mostly sunny", isDay:true, aliases:["barcelona"] },
  { city:"Guadalajara", country:"Mexico", lat:20.6597, lon:-103.3496, temp:21, high:29, low:17, precip:30, cond:"Light rain", isDay:false, aliases:["guadalajara"] },
  { city:"Cape Town", country:"South Africa", lat:-33.9249, lon:18.4241, temp:12, high:18, low:12, precip:0, cond:"Clear with periodic clouds", isDay:false, aliases:["cape town"] },
  { city:"Alexandria", country:"Egypt", lat:31.2001, lon:29.9187, temp:27, high:28, low:26, precip:0, cond:"Sunny", isDay:true, aliases:["alexandria"] },
  { city:"Istanbul", country:"Turkey", lat:41.0082, lon:28.9784, temp:22, high:27, low:21, precip:15, cond:"Sunny", isDay:true, aliases:["istanbul"] }
];

function estimateFeelsLike(tempC, precipPct){
  if(tempC >= 27) return Math.round(tempC + (precipPct/100)*4);
  if(tempC <= 10) return Math.round(tempC - 2);
  return Math.round(tempC);
}

function tempWord(c){
  if(c < 0) return "freezing";
  if(c < 10) return "cold";
  if(c < 16) return "chilly";
  if(c < 22) return "mild";
  if(c < 28) return "warm";
  if(c < 34) return "hot";
  return "scorching";
}

function hashStr(str){
  let h = 0;
  for(let i = 0; i < str.length; i++){ h = (h * 31 + str.charCodeAt(i)) >>> 0; }
  return h;
}
function pick(arr, seed){ return arr[seed % arr.length]; }

const OPENERS = [
  (t, tw, u) => `It's a ${tw} ${t}${u} outside`,
  (t, tw, u) => `It's very ${tw} outside, a total of ${t}${u}`,
  (t, tw, u) => `You're looking at a ${tw} ${t}${u} today`,
  (t, tw, u) => `Outside it's sitting at a ${tw} ${t}${u}`,
  (t, tw, u) => `It's shaping up to be a ${tw} ${t}${u} day`,
  (t, tw, u) => `Right now it's a ${tw} ${t}${u}`
];

const CLAUSES = {
  thunder: ["with thunder rumbling in the distance", "and storms are brewing", "with lightning flashing overhead", "and a storm's rolling through"],
  snow: ["with snow drifting down", "and flurries in the air", "with a fresh dusting of snow", "and the ground's turning white"],
  fog: ["with fog rolling through", "and visibility's a bit hazy", "with a thick mist hanging around"],
  rain: ["with steady rain coming down", "and rain's rolling in", "with showers on the way", "and it looks like a wet one", "with a light drizzle in the air"],
  partly: ["with a few clouds drifting by", "under a mix of sun and clouds", "with patchy clouds overhead"],
  cloudy: ["under a blanket of grey clouds", "with overcast skies", "and the sky's staying overcast", "with the sun tucked behind clouds"],
  clear: ["under clear skies", "with barely a cloud in sight", "and the sun is out in full force", "with wall-to-wall sunshine"]
};

const CLOTHING = {
  cold:   ["a warm coat and scarf", "your heaviest jacket and gloves", "layers topped with a wool coat", "a cozy sweater under a winter coat", "a thick coat, hat, and gloves"],
  chilly: ["a warm jacket", "a comfy sweater", "a light coat just in case", "a hoodie and jeans"],
  mild:   ["a light jacket or hoodie", "something with long sleeves", "a cardigan for the cooler moments", "a flannel and jeans"],
  warm:   ["a t-shirt and light pants", "something breathable", "your favorite short sleeves", "shorts and a light top"],
  hot:    ["shorts and a breathable shirt", "your lightest, airiest outfit", "something loose and breathable", "a tank top and sunglasses"]
};

const RAIN_GEAR = ["a comfy raincoat", "an umbrella", "waterproof boots", "a rain jacket with a hood", "a poncho and sturdy shoes"];

const FOOD = {
  cold: ["some warm coffee", "a hot cocoa", "a bowl of soup", "some hot tea", "a warm bowl of ramen", "a cup of mulled cider"],
  mild: ["a warm tea", "your favorite comfort snack", "a hearty sandwich", "some fresh-baked bread", "a bowl of pasta"],
  hot:  ["an iced coffee", "a cold lemonade", "some ice cream", "a chilled fruit smoothie", "an ice-cold soda", "a fruity popsicle"]
};

const capitalize = s => s.charAt(0).toUpperCase() + s.slice(1);

const TEMPLATES = [
  (o, cl, item, food) => `${o} ${cl}. Grab ${item} and maybe treat yourself to ${food} while you're out there.`,
  (o, cl, item, food) => `${o} ${cl}, so ${item} is the move today. A bit of ${food} wouldn't hurt either.`,
  (o, cl, item, food) => `${o} ${cl}. Honestly, ${item} and ${food} is about all you need to be comfortable.`,
  (o, cl, item, food) => `${o} ${cl}. Throw on ${item}, and if you're craving something, ${food} really hits the spot.`,
  (o, cl, item, food) => `${o} ${cl}. ${capitalize(item)} should do the trick, and ${food} sounds pretty good right about now.`,
  (o, cl, item, food) => `${o} ${cl}. Reach for ${item}, and there's never a bad time for ${food}.`,
  (o, cl, item, food) => `${o} ${cl}. ${capitalize(item)} will keep you comfortable, and ${food} rounds things out nicely.`,
  (o, cl, item, food) => `${o} ${cl}. Perfect excuse to wear ${item} and enjoy ${food} at some point today.`,
  (o, cl, item, food) => `${o} ${cl}. You'll be glad you packed ${item}, and ${food} makes for a nice bonus.`,
  (o, cl, item, food) => `${o} ${cl}. Not a bad day for ${item}, paired with ${food} if you're in the mood.`
];

function generateDescription(city, tempC, cond, precip){
  const seed = hashStr(city + cond + tempC);
  const tw = tempWord(tempC);
  const opener = pick(OPENERS, seed)(toDisplayTemp(tempC), tw, unitSuffix());

  const c = cond.toLowerCase();
  let group = "clear", isRainy = false;
  if(c.includes("thunder")){ group = "thunder"; isRainy = true; }
  else if(c.includes("snow")){ group = "snow"; }
  else if(c.includes("fog")){ group = "fog"; }
  else if(c.includes("rain") || c.includes("drizzle")){ group = "rain"; isRainy = true; }
  else if(c.includes("partly")){ group = "partly"; }
  else if(c.includes("cloud") || c.includes("overcast")){ group = "cloudy"; }
  const clause = pick(CLAUSES[group], seed + 1);

  let clothingKey = "mild";
  if(tempC < 10) clothingKey = "cold";
  else if(tempC < 16) clothingKey = "chilly";
  else if(tempC < 22) clothingKey = "mild";
  else if(tempC < 28) clothingKey = "warm";
  else clothingKey = "hot";
  const clothing = pick(CLOTHING[clothingKey], seed + 2);

  const foodKey = tempC < 16 ? "cold" : (tempC < 24 ? "mild" : "hot");
  const food = pick(FOOD[foodKey], seed + 3);

  const item = (isRainy || precip >= 40)
    ? `${pick(RAIN_GEAR, seed + 6)} in case it rains`
    : clothing;

  const template = pick(TEMPLATES, seed + 9);
  return template(opener, clause, item, food);
}

function findInDataset(query){
  const q = query.trim().toLowerCase();
  if(!q) return null;
  let hit = DATASET.find(d => d.aliases.some(a => a === q));
  if(hit) return hit;
  hit = DATASET.find(d => d.aliases.some(a => a.includes(q) || q.includes(a)));
  return hit || null;
}

function iconFor(cond, isDay){
  const c = cond.toLowerCase();
  if(c.includes("thunder")) return "&#9928;&#65039;";
  if(c.includes("rain") || c.includes("drizzle")) return "&#127783;&#65039;";
  if(c.includes("snow")) return "&#127784;&#65039;";
  if(c.includes("fog")) return "&#127787;&#65039;";
  if(c.includes("clear") || c.includes("sunny")) return isDay ? "&#9728;&#65039;" : "&#127769;";
  if(c.includes("partly")) return "&#9925;";
  return "&#9729;&#65039;";
}

const WMO_TO_TEXT = {
  0:"Clear sky", 1:"Mainly clear", 2:"Partly cloudy", 3:"Overcast",
  45:"Fog", 48:"Icy fog", 51:"Light drizzle", 53:"Drizzle", 55:"Dense drizzle",
  56:"Freezing drizzle", 57:"Freezing drizzle", 61:"Light rain", 63:"Rain",
  65:"Heavy rain", 66:"Freezing rain", 67:"Freezing rain", 71:"Light snow",
  73:"Snow", 75:"Heavy snow", 77:"Snow grains", 80:"Rain showers", 81:"Rain showers",
  82:"Violent showers", 85:"Snow showers", 86:"Snow showers", 95:"Thunderstorm",
  96:"Thunderstorm + hail", 99:"Thunderstorm + hail"
};

async function geocode(name){
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if(!res.ok) throw new Error("geocode failed");
  const data = await res.json();
  if(!data.results || !data.results.length) throw new Error("not found");
  return data.results[0];
}

async function liveForecast(lat, lon){
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if(!res.ok) throw new Error("forecast failed");
  const data = await res.json();
  const cond = WMO_TO_TEXT[data.current.weather_code] || "Unknown";
  return {
    temp: Math.round(data.current.temperature_2m),
    high: Math.round(data.daily.temperature_2m_max[0]),
    low: Math.round(data.daily.temperature_2m_min[0]),
    precip: Math.round(data.daily.precipitation_probability_max[0]),
    cond,
    isDay: true,
    live: true,
    lon,
    feels: Math.round(data.current.apparent_temperature)
  };
}

function cardHTML(city, country, wx){
  const icon = iconFor(wx.cond, wx.isDay);
  const feelsC = wx.feels !== undefined ? wx.feels : estimateFeelsLike(wx.temp, wx.precip);
  const desc = generateDescription(city, wx.temp, wx.cond, wx.precip);
  const dateLabel = liveDateStr(wx.lon);
  const u = unitSuffix();
  return `
    <div class="card-top">
      <div>
        <div class="card-city">${city} <span class="card-date">${dateLabel}</span></div>
        <div class="card-country">${country}</div>
      </div>
      <div class="card-icon">${icon}</div>
    </div>
    <div class="card-temp">${toDisplayTemp(wx.temp)}${u}</div>
    <div class="card-cond">${wx.cond}</div>
    <p class="card-desc">${desc}</p>
    <div class="card-meta">
      <div>HIGH <span>${toDisplayTemp(wx.high)}&deg;</span></div>
      <div>LOW <span>${toDisplayTemp(wx.low)}&deg;</span></div>
      <div>RAIN <span>${wx.precip}%</span></div>
      <div>FEELS LIKE <span>${toDisplayTemp(feelsC)}&deg;</span></div>
    </div>
  `;
}

function renderCardError(card, label){
  card.classList.remove("loading");
  card.classList.add("error");
  card.innerHTML = `<div class="card-city">${label}</div><div class="card-cond">No data available for this location.</div>`;
}

const CARD_STATE = {};

function setCard(key, card, city, country, wx){
  CARD_STATE[key] = { card, city, country, wx };
  card.classList.remove("loading");
  card.innerHTML = cardHTML(city, country, wx);
}

function reRenderAllCards(){
  Object.values(CARD_STATE).forEach(({ card, city, country, wx }) => {
    card.innerHTML = cardHTML(city, country, wx);
  });
}

async function loadCapital(key, city, country, lat, lon, fallbackKey){
  const card = document.querySelector(`.card[data-key="${key}"]`);
  try{
    const wx = await liveForecast(lat, lon);
    setCard(key, card, city, country, wx);
  }catch(e){
    const snap = DATASET.find(d => d.city === fallbackKey);
    if(snap){
      setCard(key, card, snap.city, snap.country, {
        temp:snap.temp, high:snap.high, low:snap.low, precip:snap.precip, cond:snap.cond, isDay:snap.isDay, live:false, lon:snap.lon
      });
    }else{
      renderCardError(card, city);
    }
  }
}

let input;
let btn;
let resultBox;
let searchWrap;
let dropdown;
let gearBtn;
let unitPanel;
let unitOptions;

function renderCountryDropdown(){
  const countries = [...new Set(DATASET.map(d => d.country))].sort((a, b) => a.localeCompare(b));
  dropdown.innerHTML = `
    <div class="country-dropdown-label">${countries.length} countries available</div>
    <div class="country-dropdown-grid">
      ${countries.map(c => `<div class="country-dropdown-item" data-value="${c}">${c}</div>`).join("")}
    </div>
  `;
}

function updateUnitButtonStates(){
  unitOptions.forEach(b => b.classList.toggle("active", b.dataset.unit === UNIT));
}

function attachEventListeners(){
  input.addEventListener("focus", () => dropdown.classList.add("open"));
  document.addEventListener("click", (e) => {
    if(!searchWrap.contains(e.target)) dropdown.classList.remove("open");
  });
  dropdown.addEventListener("click", (e) => {
    const item = e.target.closest(".country-dropdown-item");
    if(!item) return;
    input.value = item.dataset.value;
    dropdown.classList.remove("open");
    runSearch();
  });

  gearBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    unitPanel.classList.toggle("open");
    gearBtn.classList.toggle("open", unitPanel.classList.contains("open"));
  });
  document.addEventListener("click", (e) => {
    if(!unitPanel.contains(e.target) && e.target !== gearBtn){
      unitPanel.classList.remove("open");
      gearBtn.classList.remove("open");
    }
  });
  unitOptions.forEach(b => b.addEventListener("click", () => {
    UNIT = b.dataset.unit;
    updateUnitButtonStates();
    unitPanel.classList.remove("open");
    gearBtn.classList.remove("open");
    reRenderAllCards();
  }));

  btn.addEventListener("click", runSearch);
  input.addEventListener("keydown", (e) => { if(e.key === "Enter") runSearch(); });
}

function initApp(){
  input = document.getElementById("search-input");
  btn = document.getElementById("search-btn");
  resultBox = document.getElementById("search-result");
  searchWrap = document.querySelector(".search-wrap");
  dropdown = document.getElementById("country-dropdown");
  gearBtn = document.getElementById("gear-btn");
  unitPanel = document.getElementById("unit-panel");
  unitOptions = document.querySelectorAll(".unit-option");

  renderCountryDropdown();
  updateUnitButtonStates();
  attachEventListeners();

  loadCapital("ottawa", "Ottawa", "Canada", 45.4215, -75.6972, "Ottawa");
  loadCapital("washington", "Washington, D.C.", "United States", 38.9072, -77.0369, "Washington, D.C.");
  loadCapital("mexicocity", "Mexico City", "Mexico", 19.4326, -99.1332, "Mexico City");
}

document.addEventListener("DOMContentLoaded", initApp);

function showSearchLoading(query){
  resultBox.innerHTML = `
    <div class="card loading">
      <div class="card-city">Locating "${query}"&hellip;</div>
      <div class="card-temp skel" style="width:50px;height:24px;margin-top:6px;"></div>
      <div class="card-meta"><div class="skel" style="width:120px;"></div></div>
    </div>
  `;
}

function showSearchError(query){
  resultBox.innerHTML = `
    <div class="card error">
      <div class="card-city">"${query}"</div>
      <div class="card-cond">Not in the current snapshot. Try: Mumbai, Berlin, Miami, Harare, Cairo, Dubai, Sydney, Toronto&hellip;</div>
    </div>
  `;
}

async function runSearch(){
  const query = input.value.trim();
  if(!query) return;
  dropdown.classList.remove("open");

  const originalLabel = "Check sky";
  btn.disabled = true;
  btn.textContent = "Generating Forecast...";
  showSearchLoading(query);

  try{
    const place = await geocode(query);
    const wx = await liveForecast(place.latitude, place.longitude);
    const region = place.admin1 ? `${place.admin1}, ${place.country}` : place.country;
    resultBox.innerHTML = `<div class="card"></div>`;
    setCard("search", resultBox.querySelector(".card"), place.name, region, wx);
  }catch(e){
    const hit = findInDataset(query);
    if(hit){
      resultBox.innerHTML = `<div class="card"></div>`;
      setCard("search", resultBox.querySelector(".card"), hit.city, hit.country, {
        temp:hit.temp, high:hit.high, low:hit.low, precip:hit.precip, cond:hit.cond, isDay:hit.isDay, live:false, lon:hit.lon
      });
    }else{
      delete CARD_STATE.search;
      showSearchError(query);
    }
  }finally{
    btn.disabled = false;
    btn.textContent = originalLabel;
  }
}

async function sendAIMessage(userMessage){
  const endpoint = "https://vibe-proxy-gqv4.onrender.com/v1/chat/completions";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer sk-vibe-summer-2026"
    },
    body: JSON.stringify({
      model: "class-chat-model",
      messages: [
        { role: "user", content: userMessage }
      ]
    })
  });

  if(!response.ok){
    throw new Error(`AI request failed with status ${response.status}`);
  }

  return response.json();
}
