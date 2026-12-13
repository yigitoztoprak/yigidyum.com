// Kartlar dosya sırasıyla görünür. Görselleri assets içine koy, yolları aşağıda belirt.
// visible:false kartı gizler. Açılışta gösterilecek tek işe featured:true ekle.
// study:true olan çalışmalar ana kartların altında ayrı gösterilir.
const catalog=[
 {
  title:'Lucky', visible:true, featured:true, hero:'lucky.webp', year:2026,
  category:'Character design & rendering', cover:'41.webp',
  images:['38.webp', '39.webp', '40.webp', '41.webp', '42.webp', '43.webp', '44.webp'],lead:'A drink with a little luck.',
 story:'Insert a token and press SPIN. If the reels in Lucky’s eyes match, the robot serves you a drink. I designed this character around the mechanics of a vintage slot machine, then modeled, textured and lit the robot over two weeks.',
 tools:'Maya · Substance 3D Painter · Arnold',links:{ArtStation:'https://www.artstation.com/artwork/rzXa6E'}},
 {
  title:'Courier Guy', visible:true, position:'19% center',
  category:'Game direction & 3D art', cover:'14.webp',
  images:['14.webp', '26.webp', '13.webp', '15.webp', '29.webp', '31.webp', '20.webp'],lead:'180,000 Android downloads',
 story:'One package at a time, five minutes per shift. In this arcade delivery game, every shortcut risks damaging your vehicle or cargo. As creator and game director at Mad Budgie Games, I designed the gameplay, built the city and vehicles, created the UI and led publishing alongside our lead developer.',
 tools:'Unity 6 · URP · Android open beta in Türkiye',links:{'Google Play':'https://play.google.com/store/apps/details?id=com.madbudgiegames.courierguy&hl=en',YouTube:'https://www.youtube.com/@CourierGuyGame',Instagram:'https://www.instagram.com/courierguygame/','Mad Budgie Games':'https://madbudgie.github.io/'}},
 {
  title:'Medieval Collection', visible:true, 
  category:'Game assets & PBR texturing', cover:'49.webp',
  images:['49.webp', '50.webp', '46.webp', '47.webp', '56.webp', '61.webp'],lead:'15 game-ready assets',
 story:'I built this collection over a month, from modeling and UV layouts to testing materials in Unity. The gallery pairs forest scenes with studio views so you can compare silhouettes, surfaces and wear under different lighting.',
 tools:'4K PBR · 1,600–6,700 triangles per model · Unity Built-in, URP and HDRP',links:{'Watch on YouTube':'https://www.youtube.com/watch?v=6CdkJwDJoQs',ArtStation:'https://www.artstation.com/artwork/lErn9V','itch.io':'https://yigidyum.itch.io/medieval-weapon-shield-set'}},
 {
  title:'Steampunk Torture Devices', visible:true, category:'Prop design & material studies',
  cover:'S10.webp',
  images:['S10.webp','S15.webp','S9.webp','S12.webp','S4.webp','S6.webp','S13.webp','S2.webp'],
  lead:'A workshop built around worn metal',
  story:'I used tarnished brass, dark iron and faded markings to tie these fictional props together. The A-21 model appears from multiple angles alongside a wider view of the workshop in Unity.',
  tools:'3D modeling · Texturing · Unity',links:{}
 },
 {
  title:'Casual Game Art Studies', visible:true, study:true,
  category:'Independent 3D studies based on Royal Match and Match Villains',
  cover:'D2.webp', previews:['D2.webp','D3.webp','G2.webp'],
  images:['D2.webp','D7.webp','D8.webp','D1.webp','G2.webp','D3.webp','D4.webp','D5.webp','D6.webp'],
  captions:['Royal Match · Dream Games','Royal Match · Dream Games','Royal Match · Dream Games','Royal Match · Dream Games','Match Villains · Good Job Games','Chest · Final render','Chest · Clay render','Chest · High-poly wireframe','Chest · Low-poly wireframe'],
  lead:'Modeling from reference',
  story:'I recreated these models as personal exercises in matching silhouettes, proportions and materials. The last four images show the same chest from the finished render through the underlying geometry.',
  tools:'Original designs by Dream Games (Royal Match) and Good Job Games (Match Villains). Independent studies, with no studio affiliation or commission.',links:{}
 }
];
