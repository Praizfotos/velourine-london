import hero from './assets/hero.webp';
import trench from './assets/trench.webp';
import serum from './assets/serum.webp';
import slip from './assets/slip.webp';
import bag from './assets/bag.webp';
import lipstick from './assets/lipstick.webp';
import knit from './assets/knit.webp';
import perfume from './assets/perfume.webp';
import candle from './assets/candle.webp';
import blazer from './assets/blazer.webp';
import earrings from './assets/earrings.webp';
import coat from './assets/coat.webp';
import boutique from './assets/boutique.webp';
import cream from './assets/cream.webp';
import scarf from './assets/scarf.webp';
import bag2 from './assets/bag2.webp';
import serum2 from './assets/serum2.webp';
import knit2 from './assets/knit2.webp';

export const IMG={hero,trench,serum,slip,bag,lipstick,knit,perfume,candle,blazer,earrings,coat,boutique,cream,scarf,bag2,serum2,knit2};

export const SIZES=["UK 6","UK 8","UK 10","UK 12","UK 14","UK 16"];
export const PRODUCTS=[
{id:"kensington-trench",name:"Kensington Trench Coat",cat:"Fashion",sub:"Outerwear",price:289,was:340,rating:4.9,reviews:214,img:IMG.trench,alt:IMG.coat,tag:"Icon",isNew:false,stock:14,vlabel:"Size",variants:SIZES,out:["UK 6"],low:["UK 16"],desc:"A double-breasted trench cut from bonded cotton gabardine, finished with horn-effect buttons and a self-tie belt. Showerproof, structured, and made to anchor a London wardrobe for a decade.",details:"100% bonded cotton gabardine · Showerproof finish · Fully lined in cupro · Dry clean · Made in Portugal"},
{id:"aurelia-slip",name:"Aurelia Silk Slip Dress",cat:"Fashion",sub:"Dresses",price:185,was:null,rating:4.8,reviews:167,img:IMG.slip,alt:IMG.hero,tag:"Bestseller",isNew:false,stock:9,vlabel:"Size",variants:SIZES,out:[],low:["UK 8"],desc:"Bias-cut from sandwashed mulberry silk with adjustable straps and a floor-skimming hem. Worn alone for evening, layered under tailoring by day.",details:"100% mulberry silk, 19 momme · Bias cut · Adjustable straps · Dry clean"},
{id:"mayfair-blazer",name:"Mayfair Tailored Blazer",cat:"Fashion",sub:"Tailoring",price:225,was:265,rating:4.9,reviews:142,img:IMG.blazer,alt:IMG.trench,tag:"",isNew:true,stock:18,vlabel:"Size",variants:SIZES,out:["UK 16"],low:[],desc:"A single-button blazer with a sculpted shoulder and nipped waist, tailored in a camel wool blend that holds its line from boardroom to dinner.",details:"72% wool, 28% recycled polyester · Half-canvas construction · Horn buttons · Dry clean"},
{id:"islington-coat",name:"Islington Wool Coat",cat:"Fashion",sub:"Outerwear",price:340,was:null,rating:4.7,reviews:98,img:IMG.coat,alt:IMG.trench,tag:"Limited",isNew:false,stock:4,vlabel:"Size",variants:SIZES,out:["UK 6","UK 14"],low:["UK 10"],desc:"A longline charcoal coat in double-faced Italian wool. Unlined for drape, finished with hand-felled seams and deep welt pockets.",details:"85% virgin wool, 15% cashmere · Double-faced · Made in Italy · Dry clean"},
{id:"camden-knit",name:"Camden Roll-Neck Knit",cat:"Fashion",sub:"Knitwear",price:145,was:175,rating:4.8,reviews:186,img:IMG.knit,alt:IMG.knit2,tag:"",isNew:false,stock:22,vlabel:"Size",variants:["XS","S","M","L","XL"],out:[],low:["XS"],desc:"Chunky, sculptural and unexpectedly light, knitted from traceable alpaca-blend yarn in a deep oxblood red.",details:"55% alpaca, 30% merino, 15% recycled nylon · Fully-fashioned knit · Hand wash cold"},
{id:"holland-knit",name:"Holland Park Field Knit",cat:"Fashion",sub:"Knitwear",price:128,was:null,rating:4.6,reviews:74,img:IMG.knit2,alt:IMG.knit,tag:"New in",isNew:true,stock:16,vlabel:"Size",variants:["XS","S","M","L","XL"],out:["XL"],low:[],desc:"An oversized rust knit layered over shirting or worn alone. Softly brushed, with dropped shoulders and ribbed cuffs.",details:"60% RWS wool, 40% recycled polyamide · Oversized fit · Hand wash cold"},
{id:"belgravia-tote",name:"Belgravia Leather Tote",cat:"Fashion",sub:"Bags",price:395,was:null,rating:5.0,reviews:231,img:IMG.bag,alt:IMG.bag2,tag:"Icon",isNew:false,stock:7,vlabel:"Colour",variants:["Espresso","Tan","Black"],out:["Black"],low:["Espresso"],desc:"Structured full-grain leather, suede-lined, with a padded 14-inch laptop sleeve and magnetic closure. Carries the week without complaint.",details:"Full-grain Italian leather · Suede lining · Fits 14-inch laptop · Dust bag included"},
{id:"marylebone-bag",name:"Marylebone Top-Handle Bag",cat:"Fashion",sub:"Bags",price:265,was:310,rating:4.8,reviews:119,img:IMG.bag2,alt:IMG.bag,tag:"",isNew:true,stock:11,vlabel:"Colour",variants:["Chestnut","Cream","Black"],out:[],low:["Cream"],desc:"A compact top-handle silhouette with gold-tone hardware and a detachable shoulder strap, in pebbled vegetable-tanned leather.",details:"Vegetable-tanned leather · Gold-tone hardware · Detachable strap · Dust bag included"},
{id:"sloane-hoops",name:"Sloane Gold Hoop Earrings",cat:"Fashion",sub:"Jewellery",price:85,was:null,rating:4.9,reviews:342,img:IMG.earrings,alt:IMG.scarf,tag:"Bestseller",isNew:false,stock:40,vlabel:"Size",variants:["Mini 14mm","Classic 22mm","Statement 32mm"],out:[],low:[],desc:"Hand-polished hoops in 18k gold vermeil over recycled sterling silver. Light enough to forget you are wearing them.",details:"18k gold vermeil · Recycled sterling silver core · Nickel-free · 2-year warranty"},
{id:"botanical-scarf",name:"Botanical Silk Scarf",cat:"Fashion",sub:"Accessories",price:95,was:120,rating:4.7,reviews:88,img:IMG.scarf,alt:IMG.hero,tag:"",isNew:false,stock:19,vlabel:"Colourway",variants:["Ivory / Navy","Blush / Rust"],out:["Blush / Rust"],low:[],desc:"A 90cm silk twill square printed with our hand-drawn botanical motif. At the neck, in the hair, or knotted to a tote handle.",details:"100% silk twill · 90 × 90cm · Hand-rolled edges · Dry clean"},
{id:"lumiere-serum",name:"Lumière Renewal Serum",cat:"Beauty",sub:"Skincare",price:68,was:null,rating:4.9,reviews:518,img:IMG.serum,alt:IMG.serum2,tag:"Bestseller",isNew:false,stock:60,vlabel:"Size",variants:["30ml","50ml"],out:[],low:[],desc:"A featherweight concentrate of niacinamide, squalane and stabilized vitamin C for brightness without irritation. Dermatologist reviewed.",details:"Niacinamide 10% · Squalane · Fragrance-free · Vegan · Refillable glass bottle"},
{id:"velvet-lipstick",name:"Velvet Matte Lipstick",cat:"Beauty",sub:"Make-up",price:32,was:38,rating:4.8,reviews:429,img:IMG.lipstick,alt:IMG.cream,tag:"",isNew:false,stock:85,vlabel:"Shade",variants:["Rouge Velour","Rosewood","Nude Silk","Berry Noir"],out:["Berry Noir"],low:["Rouge Velour"],desc:"One-stroke pigment with a soft-matte, non-drying finish, enriched with jojoba butter. The red our studio reaches for daily.",details:"Jojoba butter · Vitamin E · Cruelty-free · Refillable case"},
{id:"noir-parfum",name:"Noir Botanique Parfum",cat:"Beauty",sub:"Fragrance",price:120,was:null,rating:4.9,reviews:203,img:IMG.perfume,alt:IMG.candle,tag:"New in",isNew:true,stock:26,vlabel:"Size",variants:["50ml","100ml"],out:[],low:["100ml"],desc:"Amber, fig leaf and cedarwood over a base of warm musk. Blended in Grasse, bottled in London, worn after dark.",details:"Eau de parfum · 20% parfum concentration · Blended in Grasse · Cruelty-free"},
{id:"amber-candle",name:"Amber Dusk Candle",cat:"Beauty",sub:"Home",price:48,was:null,rating:4.7,reviews:156,img:IMG.candle,alt:IMG.perfume,tag:"",isNew:false,stock:0,vlabel:"Scent",variants:["Amber Dusk","Fig & Vetiver"],out:["Amber Dusk","Fig & Vetiver"],low:[],desc:"Hand-poured rapeseed wax in an amber glass vessel, with a 55-hour burn and a crackling wooden wick.",details:"Rapeseed & coconut wax · 55-hour burn · Wooden wick · Reusable vessel"},
{id:"creme-velours",name:"Crème Velours Moisturiser",cat:"Beauty",sub:"Skincare",price:54,was:64,rating:4.8,reviews:287,img:IMG.cream,alt:IMG.serum,tag:"",isNew:false,stock:44,vlabel:"Size",variants:["50ml","Refill 50ml"],out:[],low:[],desc:"A whipped ceramide cream that cushions skin through central-heating season. Absorbs to a satin finish under make-up.",details:"5 ceramides · Panthenol · Fragrance-free · Refills save 20% plastic"},
{id:"ritual-set",name:"The Evening Ritual Set",cat:"Beauty",sub:"Skincare",price:98,was:122,rating:5.0,reviews:176,img:IMG.serum2,alt:IMG.serum,tag:"Gift",isNew:true,stock:13,vlabel:"Set",variants:["Serum + Crème","Serum + Crème + Candle"],out:[],low:["Serum + Crème + Candle"],desc:"Our two skincare icons in a linen-lined gift box with a muslin cloth and a printed evening ritual card.",details:"Lumière Serum 30ml · Crème Velours 50ml · Gift box & ritual card included"}
];
export const COLLECTIONS=[
{id:"london-edit",name:"The London Edit",img:IMG.trench,blurb:"Trench, tailoring and leather: the uniform of the city, refined.",ids:["kensington-trench","mayfair-blazer","belgravia-tote","sloane-hoops","islington-coat","marylebone-bag"]},
{id:"evening-silk",name:"Evening Silk",img:IMG.hero,blurb:"Bias-cut silk, gold and a red lip. Dressing for after dark.",ids:["aurelia-slip","botanical-scarf","velvet-lipstick","sloane-hoops","noir-parfum"]},
{id:"beauty-ritual",name:"The Beauty Ritual",img:IMG.serum2,blurb:"Skincare and scent in small, considered steps.",ids:["lumiere-serum","creme-velours","ritual-set","noir-parfum","amber-candle","velvet-lipstick"]},
{id:"autumn-tailoring",name:"Autumn Tailoring",img:IMG.blazer,blurb:"Camel, charcoal and oxblood, with structure softened by knit.",ids:["mayfair-blazer","islington-coat","camden-knit","holland-knit","kensington-trench"]}
];
export const ARTICLES=[
{id:"capsule-wardrobe",title:"The twelve-piece London capsule",cat:"Style notes",mins:6,img:IMG.boutique,date:"12 December 2026",intro:"A wardrobe that survives the Northern line, a client lunch and a gallery private view, without a single panic purchase.",body:[["Start with the coat","In London, your coat is your outfit for five months of the year. Choose one impeccable trench or wool coat in a colour that works with everything you own, and the rest of the capsule assembles itself around it."],["Two knits, two silhouettes","A fine roll-neck for layering under tailoring, and one chunky knit that carries a look on its own. Oxblood, rust and cream rotate without ever reading as a uniform."],["The evening shortcut","A bias-cut silk dress is the hardest-working piece we make: trainers by day, gold hoops and a red lip by night. If a piece cannot do two settings, it does not make the twelve."]]},
{id:"serum-layering",title:"How to layer serum without pilling",cat:"Beauty ritual",mins:4,img:IMG.serum,date:"28 November 2026",intro:"Pilling is rarely the product's fault. It is almost always order, quantity, or impatience.",body:[["Thinnest first","Water-based serums go on before oils and creams, always. Two to three drops is a full face. More product simply sits on the surface waiting to roll."],["Wait sixty seconds","The step everyone skips. Give each layer a minute to settle before the next, and your moisturiser will glide rather than drag."],["Press, do not rub","Warm the cream between palms and press it in. Rubbing shears the layers beneath and is the fastest route to those little rolls under foundation."]]},
{id:"leather-care",title:"Caring for full-grain leather in a wet city",cat:"Craft",mins:5,img:IMG.bag,date:"14 November 2026",intro:"Rain is not the enemy of good leather. Neglect is. Our atelier's five-minute monthly ritual.",body:[["Dry slowly, never with heat","Caught in a downpour? Empty the bag, stuff it with tissue to hold its shape, and let it dry at room temperature away from radiators."],["Condition monthly","A pea-sized amount of neutral cream, worked in circles with a soft cloth. Full-grain leather drinks it in and develops the patina that makes a bag yours."],["Rest between wears","Leather needs a day off to release moisture. Rotating two bags doubles the life of both. It is the most honest upsell we will ever make."]]}
];
export const REVIEWS={
default:[["Amara O.","London",5,"Exceeded the photographs. The quality is a clear step above high-street equivalents and delivery arrived in two days, beautifully boxed."],["Charlotte W.","Bath",5,"I have bought three pieces from Velourine now. Sizing is true, returns were painless when I needed an exchange, and everything still looks new."],["Priya S.","Manchester",4,"Lovely quality and the packaging felt like a gift to myself. Docked one star only because my size sold out before I could reorder."]]
};

export const COLOURS={
"kensington-trench":[["Stone","#cbbfa9"],["Black","#141414"],["Olive","#5a5b45"]],
"aurelia-slip":[["Copper","#b35c1e"],["Champagne","#e3d3b8"],["Black","#141414"]],
"mayfair-blazer":[["Camel","#c8a887"],["Black","#141414"],["Charcoal","#3c3c3e"]],
"islington-coat":[["Charcoal","#3c3c3e"],["Camel","#c8a887"],["Black","#141414"]],
"camden-knit":[["Oxblood","#5e1220"],["Cream","#ece2d0"],["Charcoal","#3c3c3e"]],
"holland-knit":[["Rust","#a3542c"],["Ecru","#e8ddc9"],["Slate","#6e6e6e"]],
"belgravia-tote":[["Espresso","#3a2418"],["Tan","#b07a45"],["Black","#141414"]],
"marylebone-bag":[["Chestnut","#6b3a22"],["Cream","#ece2d0"],["Black","#141414"]],
"sloane-hoops":[["Gold","#c9a24b"],["Silver","#c9c9cd"]],
"botanical-scarf":[["Ivory / Navy","#e9e4d8"],["Blush / Rust","#d9a08a"]],
"lumiere-serum":[["Clear","#eef0ea"]],
"velvet-lipstick":[["Rouge Velour","#a31621"],["Rosewood","#7c3a3a"],["Nude Silk","#c69a7d"],["Berry Noir","#4a1420"]],
"noir-parfum":[["Amber","#8a5a1e"]],
"amber-candle":[["Amber","#7a4416"],["Fig","#4c5540"]],
"creme-velours":[["Ivory","#f1ead9"]],
"ritual-set":[["Ivory","#f1ead9"],["Black","#141414"]]};
export const MATERIALS={"kensington-trench":"Cotton","aurelia-slip":"Silk","mayfair-blazer":"Wool","islington-coat":"Wool","camden-knit":"Alpaca","holland-knit":"Wool","belgravia-tote":"Leather","marylebone-bag":"Leather","sloane-hoops":"Gold vermeil","botanical-scarf":"Silk","lumiere-serum":"Skincare","velvet-lipstick":"Make-up","noir-parfum":"Fragrance","amber-candle":"Wax","creme-velours":"Skincare","ritual-set":"Skincare"};
export const LOOKS=[
{name:"The Boardroom",img:IMG.blazer,alt:"Model in a camel tailored suit against a dark studio wall",desc:"A sculpted camel blazer, structured leather and gold hoops. For the office, the meeting, and everything after.",items:[["mayfair-blazer",46,34],["marylebone-bag",66,58],["sloane-hoops",58,12]]},
{name:"Leather Minimalism",img:IMG.trench,alt:"Model in a long trench coat on a London street",desc:"One long line of bonded cotton, full-grain leather and silk at the neck. Nothing spare, nothing missing.",items:[["kensington-trench",50,42],["belgravia-tote",66,66],["botanical-scarf",50,20]]},
{name:"Quiet Luxury",img:IMG.slip,alt:"Model in a champagne silk slip dress, seated in studio light",desc:"Bias-cut silk in champagne, worn with bare gold and a scent that stays close to the skin.",items:[["aurelia-slip",52,52],["sloane-hoops",56,22],["noir-parfum",72,78]]},
{name:"Evening in Mayfair",img:IMG.hero,alt:"Model in a copper silk slip dress against a warm studio backdrop",desc:"Copper silk that moves when you do, a red lip and gold at the ear. Dressing for after dark.",items:[["aurelia-slip",48,46],["velvet-lipstick",68,70],["sloane-hoops",50,14]]}];

export const INITIAL_ORDERS=[
{id:"VL-10482",date:"18 Dec 2026",status:"Delivered",stage:3,total:185,items:[["Aurelia Silk Slip Dress","UK 10",1,185]],method:"Standard delivery"},
{id:"VL-10517",date:"27 Dec 2026",status:"Dispatched",stage:2,total:100,items:[["Lumière Renewal Serum","30ml",1,68],["Velvet Matte Lipstick","Rouge Velour",1,32]],method:"Next-day delivery"}
];
export const INITIAL_ADDRESSES=[{label:"Home",line:"Flat 4, 22 Canonbury Lane, London N1 2AS"},{label:"Studio",line:"Unit 7, Printworks Yard, London E8 3QN"}];
