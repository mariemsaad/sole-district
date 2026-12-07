/* SOLE DISTRICT — product catalogue (demo data).
   Images: Unsplash CDN. Every <img> has an onerror fallback (see main.js -> imgFallback). */
const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const SN = [38,39,40,41,42,43,44,45], AP = ['XS','S','M','L','XL','XXL'], ONE = ['ONE SIZE'];
const I = {
  s1:'photo-1542291026-7eec264c27ff', s2:'photo-1549298916-b41d501d3772', s3:'photo-1600185365926-3a2ce3cdb9eb',
  s4:'photo-1595950653106-6c9ebd614d3a', s5:'photo-1606107557195-0e29a4b5b4aa', s6:'photo-1491553895911-0055eca6402d',
  s7:'photo-1460353581641-37baddab0fa2', s8:'photo-1552346154-21d32810aba3', s9:'photo-1525966222134-fcfa99b8ae77',
  s10:'photo-1514989940723-e8e51635b782', s11:'photo-1560769629-975ec94e6a86', s12:'photo-1543508282-6319a3e2621f',
  t1:'photo-1521572163474-6864f9cf17ab', t2:'photo-1556821840-3a63f95609a7', t3:'photo-1624378439575-d8705ad7ae80',
  t4:'photo-1578768079052-aa76e52ff62e', t5:'photo-1551028719-00167b16eac5', t6:'photo-1588850561407-ed78c282e89b',
  t7:'photo-1553062407-98eeb64c6a62', t8:'photo-1586350977771-b3b0abd50c82', t9:'photo-1552902865-b72c031ac5ea', t10:'photo-1576566588028-4147f3842f27'
};
const mk = (id,name,brand,cat,sub,price,old,colors,sizes,a,b,badges,stock,desc,specs) =>
  ({id,name,brand,cat,sub,price,old,colors,sizes,imgs:[U(I[a]),U(I[b]),U(I[a],1200)+'&crop=bottom',U(I[b],1200)+'&crop=top'],badges,stock,desc,specs,date:id});
const PRODUCTS = [
 mk(1,'Air Force 1 \'07 Triple White','Nike','sneakers','Sneakers',119,null,['White','Black'],SN,'s1','s2',['bestseller'],24,'The icon of the court turned the street. Full-grain leather upper, Air-Sole cushioning and the clean stitched silhouette that defined a generation.',{Upper:'Full-grain leather',Sole:'Rubber cupsole',Cushioning:'Nike Air',Fit:'True to size'}),
 mk(2,'Dunk Low Retro "Panda"','Nike','sneakers','Sneakers',129,null,['Black/White'],SN,'s3','s4',['bestseller','new'],12,'Clean black-and-white colour blocking on a skate-bred low-top. Padded collar, perforated toe box, pure hardwood heritage.',{Upper:'Leather',Sole:'Rubber cupsole',Fit:'True to size',Style:'Low-top'}),
 mk(3,'Air Max 90 "Infrared"','Nike','sneakers','Sneakers',149,179,['White/Red'],SN,'s1','s5',['sale'],9,'Waffle outsole, visible Max Air unit and bold infrared accents. A running-turned-streetwear legend.',{Upper:'Leather & mesh',Cushioning:'Max Air',Fit:'True to size'}),
 mk(4,'Samba OG','Adidas','sneakers','Sneakers',110,null,['Black/White','Cream'],SN,'s6','s7',['bestseller'],30,'Terrace icon. Soft leather upper, suede overlays and a gum rubber outsole.',{Upper:'Leather & suede',Sole:'Gum rubber',Fit:'Narrow — size up'}),
 mk(5,'Campus 00s','Adidas','sneakers','Sneakers',100,null,['Grey','Black'],SN,'s8','s9',['new'],18,'Chunky 2000s revival with a plush suede upper and bold three-stripe branding.',{Upper:'Suede',Sole:'Rubber',Fit:'True to size'}),
 mk(6,'550 White Green','New Balance','sneakers','Sneakers',130,null,['White/Green'],SN,'s10','s11',['bestseller'],0,'80s basketball DNA reborn. Premium leather with heritage colour pops. Currently sold out — join the waitlist.',{Upper:'Leather',Sole:'Rubber',Fit:'True to size'}),
 mk(7,'9060 Sea Salt','New Balance','sneakers','Sneakers',150,null,['Sea Salt','Grey'],SN,'s12','s2',['new'],14,'Futuristic, layered, ABZORB-cushioned. A maximalist take on 99X heritage.',{Upper:'Suede & mesh',Cushioning:'ABZORB SBS',Fit:'True to size'}),
 mk(8,'Chuck 70 High Top','Converse','sneakers','Sneakers',95,115,['Black','Parchment'],SN,'s9','s6',['sale'],40,'Heavier canvas, cushioned insole and vintage-inspired details.',{Upper:'12oz canvas',Sole:'Rubber',Fit:'Half size down'}),
 mk(9,'Air Jordan 1 Retro High OG','Jordan','sneakers','Sneakers',180,null,['Chicago','Bred'],SN,'s5','s1',['new','bestseller'],7,'The shoe that started it all. Premium leather, Wings logo, Air-Sole unit.',{Upper:'Premium leather',Cushioning:'Air-Sole',Fit:'True to size'}),
 mk(10,'Palermo Vintage','Puma','sneakers','Sneakers',90,null,['Cream/Red','Green'],SN,'s4','s8',['new'],22,'Terrace-born, suede T-toe and gum sole. Retro football vibes.',{Upper:'Suede',Sole:'Gum rubber',Fit:'True to size'}),
 mk(11,'District Oversized Tee','Sole District','streetwear','T-Shirts',45,null,['Black','Off-White'],AP,'t1','t3',['bestseller'],60,'240gsm heavyweight cotton with dropped shoulders and a puff-print back graphic.',{Fabric:'100% cotton 240gsm',Fit:'Oversized',Care:'Cold wash'}),
 mk(12,'Essential Premium Hoodie','Sole District','streetwear','Hoodies',95,120,['Charcoal','Black'],AP,'t2','t4',['sale','bestseller'],35,'Brushed-back 450gsm fleece, double-layer hood, embroidered chest mark.',{Fabric:'80% cotton 20% poly',Weight:'450gsm',Fit:'Boxy'}),
 mk(13,'Utility Cargo Pants','Sole District','streetwear','Pants',110,null,['Olive','Black'],AP,'t5','t6',['new'],20,'Six-pocket cargo with adjustable ankle toggles and a relaxed tapered leg.',{Fabric:'Cotton ripstop',Fit:'Relaxed taper',Pockets:'6'}),
 mk(14,'Culture Graphic Sweatshirt','Sole District','streetwear','Sweatshirts',85,null,['Off-White','Charcoal'],AP,'t4','t2',['new'],16,'Crewneck with vintage-washed front graphic and ribbed trims.',{Fabric:'100% cotton fleece',Fit:'Oversized'}),
 mk(15,'Coach Jacket','Sole District','streetwear','Jackets',140,175,['Black','Red'],AP,'t6','t5',['sale'],11,'Water-resistant shell, snap front and lightly lined interior.',{Fabric:'Nylon shell',Lining:'Cotton mesh',Fit:'Regular'}),
 mk(16,'Six-Panel Dad Cap','Sole District','streetwear','Caps',35,null,['Black','Red','Cream'],ONE,'t7','t8',['bestseller'],80,'Washed cotton twill with embroidered logo and adjustable strap.',{Fabric:'Cotton twill',Fit:'Adjustable'}),
 mk(17,'Street Crossbody Bag','Sole District','streetwear','Bags',65,null,['Black'],ONE,'t8','t7',['new'],0,'Compact nylon crossbody with three zip pockets. Restock coming soon.',{Fabric:'Ripstop nylon',Capacity:'2.5L'}),
 mk(18,'District Crew Socks 3-Pack','Sole District','streetwear','Socks',24,null,['White','Black'],ONE,'t9','t10',['bestseller'],120,'Cushioned terry sole, ribbed cuff and woven logo. Pack of three.',{Fabric:'Cotton blend',Pack:'3 pairs'}),
 mk(19,'Heavyweight Joggers','Sole District','streetwear','Joggers',80,null,['Charcoal','Black'],AP,'t10','t9',['new'],27,'Brushed fleece joggers with tapered cuff and zip pocket.',{Fabric:'Cotton fleece 400gsm',Fit:'Tapered'}),
 mk(20,'Chain & Lace Accessory Set','Sole District','streetwear','Accessories',29,39,['Silver','Black'],ONE,'t3','t1',['sale'],45,'Premium lace set plus metal lace-lock charm to personalise your pair.',{Material:'Waxed cotton & steel',Contents:'2 laces + charm'}),
];
const getProduct = id => PRODUCTS.find(p => p.id === +id);
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
