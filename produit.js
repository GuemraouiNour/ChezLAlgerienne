// produits.js — Source unique de vérité
// Tous les produits du catalogue AMOUR

window.ALL_PRODUCTS = [
  // ===== HOMME =====
  { nom:"Pure XS", marque:"Paco Rabanne", prix:"65 000 FCFA", numprice:65000, ancien:"85 000 FCFA", img:"purexshommepacorabanne.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Bergamote","Spicy","Vanilla"], rating:"4.0", votes:"3 604", desc:"L'excès à l'état pur. Pure XS est un parfum masculin aromatique épicé qui incarne la dualité entre fraîcheur explosive et sensualité brûlante.", tete:"Gingembre, Pamplemousse, Thym", coeur:"Vanille, Cannelle, Cuir", fond:"Myrrhe, Sucre, Cèdre", isNew:false, isCoffret:false },
  { nom:"Reef 33", marque:"Reef Perfumes", prix:"55 000 FCFA", numprice:55000, ancien:"", img:"reef33.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Woody"], rating:"4.5", votes:"450", desc:"Élégance orientale et modernité. Reef 33 s'ouvre sur l'éclat luxueux du safran, équilibré par le romarin.", tete:"Safran", coeur:"Romarin", fond:"Oud", isNew:false, isCoffret:false },
  { nom:"Spicebomb Dark Leather", marque:"Viktor & Rolf", prix:"85 000 FCFA", numprice:85000, ancien:"105 000 FCFA", img:"spicebomb.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Cedar","Woody"], rating:"4.4", votes:"210", desc:"Une présence puissante et énigmatique. Spicebomb Dark Leather dévoile des notes explosives de poivre noir.", tete:"Poivre Noir, Muscade", coeur:"Encens", fond:"Cuir Sombre", isNew:false, isCoffret:false },
  { nom:"Erba Pura", marque:"Xerjoff", prix:"165 000 FCFA", numprice:165000, ancien:"185 000 FCFA", img:"xerjoferbapura.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Citrus","Fruity","Vanilla"], rating:"4.7", votes:"1 200", desc:"Un chef-d'œuvre fruité et solaire. Erba Pura est une explosion d'agrumes de Sicile et de fruits méditerranéens.", tete:"Citron, Bergamote, Orange", coeur:"Fruits méditerranéens", fond:"Vanille, Ambre, Musc blanc", isNew:false, isCoffret:false },
  { nom:"The Most Wanted", marque:"Azzaro", prix:"75 000 FCFA", numprice:75000, ancien:"105 000 FCFA", img:"azzaro.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Vanilla","Woody"], rating:"4.5", votes:"890", desc:"Un parfum masculin intense et irrésistiblement séduisant. The Most Wanted associe un accord caramel ultra-addictif.", tete:"Gingembre rouge", coeur:"Accord boisé incandescent", fond:"Vanille Bourbon", isNew:false, isCoffret:false },
  { nom:"Noir Al Majed Oud", marque:"Al Majed Oud", prix:"55 000 FCFA", numprice:55000, ancien:"75 000 FCFA", img:"noiralmajed.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fruity","Woody","Musk","Amber"], rating:"4.3", votes:"180", desc:"Un parfum mixte, intense et mystérieux. Noir Al Majed Oud marie des notes fruitées de prune et de framboise.", tete:"Prune, Framboise, Bergamote", coeur:"Iris, Rose, Oliban", fond:"Cuir, Bois de gaïac, Tabac", isNew:false, isCoffret:false },
  { nom:"Orange du Brésil", marque:"Xerjoff", prix:"205 000 FCFA", numprice:205000, ancien:"245 000 FCFA", img:"orangedubresil.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Citrus","Fruity","Vanilla"], rating:"4.4", votes:"320", desc:"Un cocktail de fruits précieux, une douceur vanillée et un sillage qui attire tous les regards.", tete:"Orange", coeur:"Melon", fond:"Musc blanc", isNew:false, isCoffret:false },
  { nom:"Decas", marque:"Xerjoff", prix:"175 000 FCFA", numprice:175000, ancien:"195 000 FCFA", img:"decas.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Vanilla","Woody"], rating:"4.3", votes:"150", desc:"Une élégance qui se porte, une signature qui se reconnaît. Decas est un parfum ambré et épicé.", tete:"Mandarine", coeur:"Tubéreuse", fond:"Tabac, Vanille", isNew:false, isCoffret:false },
  { nom:"Torino 23", marque:"Xerjoff", prix:"135 000 FCFA", numprice:135000, ancien:"155 000 FCFA", img:"torino23.jpg", size:"50 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Fresh","Woody","Spicy"], rating:"4.2", votes:"95", desc:"Un parfum de caractère, une élégance qui se remarque sans jamais en faire trop.", tete:"Fleurs", coeur:"Épices fraîches", fond:"Boisé", isNew:false, isCoffret:false },
  { nom:"Torino 25", marque:"Xerjoff", prix:"125 000 FCFA", numprice:125000, ancien:"175 000 FCFA", img:"torino25.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Woody","Leather"], rating:"4.5", votes:"110", desc:"L'élégance de la victoire dans un parfum ! Épicé, cuiré et boisé.", tete:"Pamplemousse, Gingembre", coeur:"Safran, Cuir, Rhubarbe", fond:"Genévrier, Vétiver, Ambre", isNew:false, isCoffret:false },
  { nom:"Ouverture", marque:"Xerjoff", prix:"115 000 FCFA", numprice:115000, ancien:"135 000 FCFA", img:"ouverture.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Floral","Amber","Musky"], rating:"4.4", votes:"130", desc:"L'élégance n'a pas de genre ! Ouverture est une fragrance florale et ambrée.", tete:"Bergamote", coeur:"Rose, Cannelle", fond:"Ambre, Musc", isNew:false, isCoffret:false },
  { nom:"Boss Bottled Night", marque:"Hugo Boss", prix:"55 000 FCFA", numprice:55000, ancien:"75 000 FCFA", img:"bossnight.jpg", size:"200 ml", gender:"Hommes", type:"Eau De Toilette", notes:["Fresh","Woody","Musk"], rating:"4.2", votes:"540", desc:"Une fraîcheur boisée, une touche de mystère et une élégance masculine intemporelle.", tete:"Lavande, Bouleau", coeur:"Violette, Cardamome", fond:"Musc, Vanille", isNew:false, isCoffret:false },
  { nom:"The Scent Private Accord", marque:"Hugo Boss", prix:"65 000 FCFA", numprice:65000, ancien:"85 000 FCFA", img:"bossthescent.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Gourmand","Vanilla","Leather"], rating:"4.3", votes:"280", desc:"Cacao, café et sensualité. Une signature masculine gourmande, élégante et irrésistiblement séduisante.", tete:"Cacao", coeur:"Café", fond:"Vanille, Cuir", isNew:false, isCoffret:false },
  { nom:"Boss Collection", marque:"Hugo Boss", prix:"95 000 FCFA", numprice:95000, ancien:"125 000 FCFA", img:"bosscollection.jpg", size:"50 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Fresh","Vanilla","Musk"], rating:"4.1", votes:"120", desc:"Le luxe ne fait pas toujours de bruit. Lavande fraîche, ambre sensuel et vanille gourmande.", tete:"Lavande", coeur:"Ambre", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"African Leather", marque:"Memo Paris", prix:"75 000 FCFA", numprice:75000, ancien:"105 000 FCFA", img:"africanleather.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Woody","Vetiver"], rating:"4.5", votes:"190", desc:"Un voyage olfactif riche en cuir, épices et bois précieux.", tete:"Cardamome", coeur:"Cuir", fond:"Vétiver, Oud", isNew:false, isCoffret:false },
  { nom:"Tabac Sahara", marque:"Guerlain", prix:"125 000 FCFA", numprice:125000, ancien:"155 000 FCFA", img:"tabacsahara.jpg", size:"75 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Vanilla","Woody"], rating:"4.6", votes:"240", desc:"La puissance du tabac fumé, la gourmandise de la framboise et la chaleur de l'ambre gris.", tete:"Encens", coeur:"Framboise", fond:"Tabac, Myrrhe", isNew:false, isCoffret:false },
  { nom:"Woody Leather", marque:"Clive Christian", prix:"265 000 FCFA", numprice:265000, ancien:"285 000 FCFA", img:"woodyleather.jpg", size:"50 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Cedar","Woody","Spicy"], rating:"4.7", votes:"85", desc:"La noblesse du cuir et la profondeur du bois. Un parfum d'exception pour les connaisseurs.", tete:"Mandarine, Safran", coeur:"Tabac", fond:"Oud, Cuir", isNew:false, isCoffret:false },
  { nom:"Enclave", marque:"Amouage", prix:"245 000 FCFA", numprice:245000, ancien:"265 000 FCFA", img:"enclave.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Fresh","Musk","Amber","Woody"], rating:"4.6", votes:"160", desc:"Fraîcheur intense de menthe, épices envoûtantes, ambre chaud et notes boisées.", tete:"Menthe poivrée", coeur:"Résine oliban", fond:"Ambre, Bois", isNew:false, isCoffret:false },
  { nom:"Honour Man", marque:"Amouage", prix:"215 000 FCFA", numprice:215000, ancien:"250 000 FCFA", img:"honour.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Woody","Leather"], rating:"4.5", votes:"140", desc:"Élégant, puissant et distingué. Le parfum d'un homme qui connaît sa valeur.", tete:"Poivre rose", coeur:"Encens", fond:"Oud, Cuir", isNew:false, isCoffret:false },
  { nom:"Interlude Man", marque:"Amouage", prix:"240 000 FCFA", numprice:240000, ancien:"265 000 FCFA", img:"interlude.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Musk","Amber","Woody"], rating:"4.7", votes:"210", desc:"Un parfum masculin, intense et magnétique. Encens fumé, oud, cuir et ambre.", tete:"Origan", coeur:"Encens", fond:"Oud, Ambre", isNew:false, isCoffret:false },
  { nom:"Althaïr", marque:"Parfums de Marly", prix:"200 000 FCFA", numprice:200000, ancien:"250 000 FCFA", img:"althair.jpg", size:"125 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Spicy","Vanilla","Woody"], rating:"4.8", votes:"380", desc:"Une vanille Bourbon majestueuse, des épices délicates et une gourmandise irrésistible.", tete:"Bergamote", coeur:"Vanille", fond:"Santal, Musc", isNew:false, isCoffret:false },
  { nom:"Ambra Calabria", marque:"Nishane", prix:"105 000 FCFA", numprice:105000, ancien:"160 000 FCFA", img:"ambracalabria.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Amber","Woody","Spicy"], rating:"4.4", votes:"175", desc:"Un extrait de parfum précieux et enveloppant, entre ambre, bois et épices douces.", tete:"Bergamote", coeur:"Ambre", fond:"Bois, Musc", isNew:false, isCoffret:false },
  { nom:"Sultan Vetiver", marque:"Nishane", prix:"120 000 FCFA", numprice:120000, ancien:"", img:"sultanvetiver.jpg", size:"50 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Vetiver","Woody","Bergamote"], rating:"4.3", votes:"90", desc:"Vétiver majestueux, profond et boisé, pour une signature olfactive pleine de caractère.", tete:"Bergamote", coeur:"Vétiver", fond:"Bois, Ambre", isNew:false, isCoffret:false },
  { nom:"Safran Cologne", marque:"Nishane", prix:"95 000 FCFA", numprice:95000, ancien:"125 000 FCFA", img:"safrancologne.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Woody"], rating:"4.2", votes:"110", desc:"Une Cologne intense au safran précieux, relevée d'épices et de bois.", tete:"Safran", coeur:"Épices", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Unutamam", marque:"Nishane", prix:"85 000 FCFA", numprice:85000, ancien:"", img:"unutamam.jpg", size:"30 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Aromatic","Gourmand","Woody"], rating:"4.1", votes:"70", desc:"Aromatique, fumé et boisé, avec une touche gourmande de caramel.", tete:"Aromatique", coeur:"Fumé", fond:"Caramel, Bois", isNew:false, isCoffret:false },
  { nom:"Hundred Silent Ways", marque:"Nishane", prix:"115 000 FCFA", numprice:115000, ancien:"175 000 FCFA", img:"hundredsilent.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fruity","Floral","Vanilla"], rating:"4.6", votes:"290", desc:"Une pêche veloutée, des fleurs blanches envoûtantes et une vanille crémeuse.", tete:"Pêche", coeur:"Fleurs blanches", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"B-612", marque:"Nishane", prix:"110 000 FCFA", numprice:110000, ancien:"165 000 FCFA", img:"nishaneb612.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fresh","Woody","Patchouli"], rating:"4.3", votes:"130", desc:"Une fragrance mixte inspirée du Petit Prince, entre fraîcheur aromatique et bois précieux.", tete:"Lavande", coeur:"Cèdre", fond:"Patchouli", isNew:false, isCoffret:false },
  { nom:"Casamorati 1888", marque:"Xerjoff", prix:"110 000 FCFA", numprice:110000, ancien:"150 000 FCFA", img:"casamorati1888.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Floral","Woody"], rating:"4.4", votes:"150", desc:"Épices précieuses, un bouquet floral raffiné et un fond boisé ambré et chaleureux.", tete:"Épices", coeur:"Floral", fond:"Boisé ambré", isNew:false, isCoffret:false },
  { nom:"Falcon Leather", marque:"Matière Première", prix:"155 000 FCFA", numprice:155000, ancien:"195 000 FCFA", img:"falconleather.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Leather","Spicy","Woody"], rating:"4.5", votes:"120", desc:"Une signature mixte, puissante et mystérieuse, pour les personnalités qui ont du caractère.", tete:"Cuir", coeur:"Épices", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Montblanc Explorer", marque:"Montblanc", prix:"65 000 FCFA", numprice:65000, ancien:"85 000 FCFA", img:"explorer.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Bergamote","Woody","Vetiver","Spicy"], rating:"4.2", votes:"410", desc:"Une fraîcheur élégante, un caractère boisé et un sillage masculin plein d'assurance.", tete:"Bergamote", coeur:"Poivre rose", fond:"Vétiver, Cuir", isNew:false, isCoffret:false },
  { nom:"Lune Féline", marque:"Atelier des Ors", prix:"225 000 FCFA", numprice:225000, ancien:"255 000 FCFA", img:"lunefeline.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Vanilla","Musk","Amber","Woody"], rating:"4.6", votes:"140", desc:"Une vanille sombre, crémeuse et addictive concentrée à 30 %.", tete:"Vanille", coeur:"Ambre", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Aube Rubis", marque:"Atelier des Ors", prix:"155 000 FCFA", numprice:155000, ancien:"185 000 FCFA", img:"auberubis.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fruity","Floral","Woody"], rating:"4.3", votes:"85", desc:"Un départ fruité et lumineux, une élégance florale et un fond boisé sensuel.", tete:"Cassis, Pamplemousse", coeur:"Violette", fond:"Patchouli, Vétiver", isNew:false, isCoffret:false },
  { nom:"Cuir Sacré", marque:"Atelier des Ors", prix:"155 000 FCFA", numprice:155000, ancien:"185 000 FCFA", img:"cuirsacre.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Leather","Spicy","Woody"], rating:"4.4", votes:"95", desc:"Le caractère du cuir, la chaleur du safran et le mystère de l'encens.", tete:"Cuir, Safran", coeur:"Encens", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Larmes du Désert", marque:"Atelier des Ors", prix:"155 000 FCFA", numprice:155000, ancien:"185 000 FCFA", img:"larmesdudesert.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Woody","Amber","Spicy"], rating:"4.5", votes:"100", desc:"Quand l'encens rencontre l'or et les bois précieux.", tete:"Encens", coeur:"Or, Bois", fond:"Ambre", isNew:false, isCoffret:false },
  { nom:"Bois Impérial", marque:"Essential Parfums", prix:"115 000 FCFA", numprice:115000, ancien:"", img:"boisimperial.jpg", size:"150 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Woody","Musk"], rating:"4.4", votes:"160", desc:"Une fraîcheur épicée, des bois vibrants et une élégance magnétique.", tete:"Épices", coeur:"Bois", fond:"Musc", isNew:false, isCoffret:false },
  { nom:"Rose Magnetic", marque:"Essential Parfums", prix:"105 000 FCFA", numprice:105000, ancien:"125 000 FCFA", img:"rosemagnetic.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Rose","Fruity","Vanilla"], rating:"4.2", votes:"110", desc:"Une rose fraîche, fruitée et délicatement vanillée.", tete:"Rose", coeur:"Fruits", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"The Musc", marque:"Essential Parfums", prix:"105 000 FCFA", numprice:105000, ancien:"125 000 FCFA", img:"themusc.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Musky","Floral","Woody"], rating:"4.3", votes:"130", desc:"Une peau délicatement parfumée, un musc enveloppant.", tete:"Musc", coeur:"Fleurs", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Patchouli Mania", marque:"Essential Parfums", prix:"105 000 FCFA", numprice:105000, ancien:"125 000 FCFA", img:"patchoulimania.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Patchouli","Vanilla","Woody"], rating:"4.1", votes:"90", desc:"Un patchouli profond, une touche de cacao, des notes boisées.", tete:"Noisette", coeur:"Cacao", fond:"Patchouli, Vétiver", isNew:false, isCoffret:false },
  { nom:"Musk Mubakhar", marque:"Arabian Oud", prix:"110 000 FCFA", numprice:110000, ancien:"135 000 FCFA", img:"muskmubakhar.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Musky","Woody","Amber"], rating:"4.4", votes:"100", desc:"Encens, bois fumés et musc velouté.", tete:"Encens", coeur:"Bois fumés", fond:"Musc velouté", isNew:false, isCoffret:false },
  { nom:"Allure Homme Édition Blanche", marque:"Chanel", prix:"115 000 FCFA", numprice:115000, ancien:"125 000 FCFA", img:"allureblanche.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Citrus","Vanilla","Woody","Fresh"], rating:"4.5", votes:"320", desc:"Fraîcheur citronnée, vanille crémeuse et bois raffinés.", tete:"Citron", coeur:"Vanille", fond:"Bois", isNew:false, isCoffret:false },
  { nom:"Midsummer Dream", marque:"Roja Parfums", prix:"255 000 FCFA", numprice:255000, ancien:"285 000 FCFA", img:"roja.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fruity","Floral","Woody"], rating:"4.6", votes:"80", desc:"Un rêve de luxe, une signature rare et raffinée.", tete:"Fruits", coeur:"Fleurs", fond:"Bois, Musc", isNew:false, isCoffret:false },
  { nom:"Red Rodeo", marque:"The Talented Table", prix:"35 000 FCFA", numprice:35000, ancien:"45 000 FCFA", img:"redrodeo.jpg", size:"50 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Woody","Amber"], rating:"4.0", votes:"60", desc:"Une fragrance audacieuse et raffinée au caractère unique.", tete:"Épices", coeur:"Bois", fond:"Ambre", isNew:false, isCoffret:false },
  { nom:"Lacoste L.12.12 Original Aqua", marque:"Lacoste", prix:"65 000 FCFA", numprice:65000, ancien:"75 000 FCFA", img:"lacosteaqua.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Toilette", notes:["Citrus","Fresh","Woody"], rating:"4.1", votes:"190", desc:"La fraîcheur a désormais une signature.", tete:"Agrumes", coeur:"Aquatique", fond:"Boisé", isNew:false, isCoffret:false },
  { nom:"Y L'Elixir", marque:"Yves Saint Laurent", prix:"95 000 FCFA", numprice:95000, ancien:"110 000 FCFA", img:"yslelixir.jpg", size:"60 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Lavande","Woody","Amber"], rating:"4.3", votes:"150", desc:"Une lavande élégante, un oud profond et un encens mystérieux.", tete:"Lavande", coeur:"Oud", fond:"Encens", isNew:false, isCoffret:false },
  { nom:"Legend Elixir", marque:"Montblanc", prix:"95 000 FCFA", numprice:95000, ancien:"110 000 FCFA", img:"legendelixir.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Lavande","Iris","Vanilla"], rating:"4.2", votes:"130", desc:"Une élégance masculine qui ne cherche pas à se faire remarquer.", tete:"Lavande", coeur:"Iris, Épices", fond:"Vanille, Ambre", isNew:false, isCoffret:false },
  { nom:"Acqua di Giò EDP", marque:"Giorgio Armani", prix:"105 000 FCFA", numprice:105000, ancien:"125 000 FCFA", img:"acquadigio.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Citrus","Fresh","Woody"], rating:"4.4", votes:"380", desc:"Fraîcheur marine, agrumes éclatants et profondeur boisée.", tete:"Agrumes", coeur:"Notes marines", fond:"Boisé", isNew:false, isCoffret:false },
  { nom:"Wild Colt", marque:"Assaf", prix:"65 000 FCFA", numprice:65000, ancien:"", img:"wildcolt.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Fresh","Spicy","Woody"], rating:"4.2", votes:"80", desc:"Fraîcheur aromatique, épices vibrantes et profondeur cuirée.", tete:"Aromatique", coeur:"Épices", fond:"Cuir", isNew:false, isCoffret:false },
  { nom:"Strike Black", marque:"Assaf", prix:"65 000 FCFA", numprice:65000, ancien:"", img:"strikeblack.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Fruity","Citrus","Spicy"], rating:"4.1", votes:"75", desc:"Ananas fruité, agrumes pétillants et épices vibrantes.", tete:"Ananas", coeur:"Agrumes", fond:"Épices", isNew:false, isCoffret:false },
  { nom:"Glitch", marque:"Assaf", prix:"65 000 FCFA", numprice:65000, ancien:"", img:"glitch.jpg", size:"125 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fruity","Vanilla","Floral"], rating:"4.3", votes:"95", desc:"Framboise juteuse, fleur d'oranger et vanille crémeuse.", tete:"Framboise", coeur:"Fleur d'oranger", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"Stronger With You Amber", marque:"Emporio Armani", prix:"95 000 FCFA", numprice:95000, ancien:"110 000 FCFA", img:"strongeramber.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Fresh","Vanilla","Musk","Amber"], rating:"4.4", votes:"210", desc:"Lavande fraîche, ambre sensuel et vanille gourmande.", tete:"Lavande", coeur:"Ambre", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"No 4 Après L'Amour", marque:"Thomas Kosmala", prix:"95 000 FCFA", numprice:95000, ancien:"", img:"kosmala4.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Citrus","Spicy","Woody"], rating:"4.5", votes:"110", desc:"Agrumes pétillants, épices, bois, musc et ambre.", tete:"Agrumes", coeur:"Épices", fond:"Bois, Musc", isNew:false, isCoffret:false },
  { nom:"Light Blue Forever", marque:"Dolce & Gabbana", prix:"95 000 FCFA", numprice:95000, ancien:"100 000 FCFA", img:"lightblueforever.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Toilette", notes:["Citrus","Fresh","Cedar"], rating:"4.2", votes:"170", desc:"Fraîcheur méditerranéenne, une élégance qui ne passe pas inaperçue.", tete:"Citron", coeur:"Pomme", fond:"Cèdre", isNew:false, isCoffret:false },
  { nom:"Scandal Intense", marque:"Jean Paul Gaultier", prix:"110 000 FCFA", numprice:110000, ancien:"", img:"scandalintense.jpg", size:"100 ml", gender:"Hommes", type:"Eau De Parfum", notes:["Aromatic","Leather","Vetiver"], rating:"4.3", votes:"120", desc:"Un caractère audacieux, une élégance sombre et une sensualité assumée.", tete:"Sauge aromatique", coeur:"Cuir", fond:"Vétiver", isNew:false, isCoffret:false },
  { nom:"Vanilla Cake", marque:"Montale", prix:"85 000 FCFA", numprice:85000, ancien:"", img:"vanillacake.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Vanilla","Gourmand","Woody"], rating:"4.4", votes:"100", desc:"Une vanille crémeuse, gourmande et terriblement séduisante.", tete:"Vanille", coeur:"Gourmand", fond:"Bois, Musc", isNew:true, isCoffret:false },
  { nom:"Montana", marque:"Montale", prix:"85 000 FCFA", numprice:85000, ancien:"", img:"montana.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Spicy","Leather","Woody"], rating:"4.2", votes:"70", desc:"Une signature de caractère, intense et raffinée.", tete:"Épices", coeur:"Cuir", fond:"Bois", isNew:true, isCoffret:false },
  { nom:"Stronger With You Tobacco", marque:"Emporio Armani", prix:"85 000 FCFA", numprice:85000, ancien:"", img:"strongertobacco.jpg", size:"100 ml", gender:"Unisexe", type:"Eau De Parfum", notes:["Vanilla","Spicy","Woody"], rating:"4.3", votes:"90", desc:"Le charme du tabac, la chaleur des épices et une vanille envoûtante.", tete:"Tabac", coeur:"Épices", fond:"Vanille", isNew:true, isCoffret:false },
  // ===== FEMME =====
  { nom:"Rose d'Isparta", marque:"Boucheron", prix:"75 000 FCFA", numprice:75000, ancien:"95 000 FCFA", img:"boucheronrose.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Rose","Spicy","Vanilla"], rating:"4.5", votes:"140", desc:"Une rose précieuse, épicée et mystérieuse.", tete:"Rose", coeur:"Safran, Encens", fond:"Vanille, Bois", isNew:false, isCoffret:false },
  { nom:"Bright Crystal Absolu", marque:"Versace", prix:"70 000 FCFA", numprice:70000, ancien:"85 000 FCFA", img:"brightcrystal.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Fruity","Floral","Musky"], rating:"4.4", votes:"320", desc:"Un éclat fruité, un bouquet floral et une fraîcheur irrésistible.", tete:"Framboise", coeur:"Pivoine", fond:"Musc", isNew:false, isCoffret:false },
  { nom:"Lady Million Empire", marque:"Paco Rabanne", prix:"67 000 FCFA", numprice:67000, ancien:"", img:"ladymillionempire.jpg", size:"80 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Fruity","Gourmand"], rating:"4.3", votes:"210", desc:"Une féminité audacieuse, un cœur floral et un fond sensuel au cognac.", tete:"Fleur", coeur:"Fruits", fond:"Cognac", isNew:false, isCoffret:false },
  { nom:"Splendida", marque:"Bvlgari", prix:"70 000 FCFA", numprice:70000, ancien:"85 000 FCFA", img:"bvlgari.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Patchouli","Musky"], rating:"4.2", votes:"160", desc:"Une élégance poudrée, un patchouli sensuel et un charme irrésistible.", tete:"Pêche blanche", coeur:"Iris", fond:"Patchouli, Musc blanc", isNew:false, isCoffret:false },
  { nom:"Black Opium", marque:"Yves Saint Laurent", prix:"75 000 FCFA", numprice:75000, ancien:"85 000 FCFA", img:"blackopium.jpg", size:"90 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Gourmand","Vanilla","Coffee"], rating:"4.6", votes:"1 500", desc:"Un café addictif, une fleur d'oranger lumineuse et une vanille envoûtante.", tete:"Café", coeur:"Fleur d'oranger", fond:"Vanille", isNew:false, isCoffret:false },
  { nom:"Chanel N°5", marque:"Chanel", prix:"90 000 FCFA", numprice:90000, ancien:"", img:"chanel5.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Aldehydé","Musky"], rating:"4.5", votes:"2 100", desc:"Le classique absolu, floral, aldéhydé et intemporel.", tete:"Aldéhydes", coeur:"Rose, Jasmin", fond:"Santal, Musc", isNew:false, isCoffret:false },
  { nom:"J'adore", marque:"Dior", prix:"88 000 FCFA", numprice:88000, ancien:"", img:"jadore.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Fruity","Musky"], rating:"4.6", votes:"1 800", desc:"Un bouquet floral somptueux, lumineux et féminin.", tete:"Magnolia", coeur:"Rose, Jasmin", fond:"Musc", isNew:false, isCoffret:false },
  { nom:"Coco Mademoiselle", marque:"Chanel", prix:"92 000 FCFA", numprice:92000, ancien:"", img:"cocomademoiselle.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Oriental","Fresh","Patchouli"], rating:"4.7", votes:"2 400", desc:"L'élégance parisienne dans un flacon.", tete:"Orange", coeur:"Rose, Litchi", fond:"Patchouli, Vanille", isNew:false, isCoffret:false },
  { nom:"Gucci Bloom", marque:"Gucci", prix:"76 000 FCFA", numprice:76000, ancien:"", img:"guccibloom.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","White floral"], rating:"4.4", votes:"780", desc:"Un jardin de fleurs blanches, naturel, élégant et envoûtant.", tete:"Tubéreuse", coeur:"Jasmin", fond:"Rangoon Creeper", isNew:false, isCoffret:false },
  { nom:"La Vie Est Belle", marque:"Lancôme", prix:"70 000 FCFA", numprice:70000, ancien:"", img:"lavieestbelle.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Gourmand","Floral","Vanilla"], rating:"4.5", votes:"1 900", desc:"Le bonheur incarné : iris, praline et vanille pour une gourmandise raffinée.", tete:"Cassis", coeur:"Iris", fond:"Praline, Vanille", isNew:false, isCoffret:false },
  { nom:"Good Girl", marque:"Carolina Herrera", prix:"78 000 FCFA", numprice:78000, ancien:"", img:"goodgirl.jpg", size:"80 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Gourmand","Floral","Cocoa"], rating:"4.5", votes:"1 200", desc:"Un contraste fascinant entre amande sucrée, tubéreuse et cacao.", tete:"Amande", coeur:"Tubéreuse", fond:"Cacao", isNew:false, isCoffret:false },
  { nom:"Scandal Femme", marque:"Jean Paul Gaultier", prix:"72 000 FCFA", numprice:72000, ancien:"", img:"scandalfemme.jpg", size:"80 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Gourmand","Honey","Patchouli"], rating:"4.3", votes:"450", desc:"Miel, patchouli et gardénia : audacieux, sucré et irrésistiblement féminin.", tete:"Miel", coeur:"Gardénia", fond:"Patchouli", isNew:false, isCoffret:false },
  { nom:"Trésor", marque:"Lancôme", prix:"82 000 FCFA", numprice:82000, ancien:"", img:"tresor.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Powdery","Fruity","Floral"], rating:"4.3", votes:"520", desc:"Un parfum poudré, fruité et romantique, autour de la rose et de la pêche.", tete:"Pêche", coeur:"Rose", fond:"Musc, Iris", isNew:false, isCoffret:false },
  { nom:"Sì", marque:"Giorgio Armani", prix:"74 000 FCFA", numprice:74000, ancien:"", img:"armani_si.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Chypré","Fruity","Vanilla"], rating:"4.4", votes:"680", desc:"Un chypré moderne, entre cassis, rose et vanille patchoulée.", tete:"Cassis", coeur:"Rose", fond:"Vanille, Patchouli", isNew:false, isCoffret:false },
  { nom:"Alien", marque:"Mugler", prix:"70 000 FCFA", numprice:70000, ancien:"", img:"alien.jpg", size:"90 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Amber","Woody"], rating:"4.4", votes:"590", desc:"Une signature solaire et mystérieuse au jasmin et bois blanc.", tete:"Jasmin", coeur:"Bois blanc", fond:"Ambre", isNew:false, isCoffret:false },
  { nom:"Libre", marque:"Yves Saint Laurent", prix:"74 000 FCFA", numprice:74000, ancien:"", img:"libre.jpg", size:"90 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Aromatic","Vanilla"], rating:"4.5", votes:"720", desc:"Lavande, fleur d'oranger et vanille : la liberté au féminin.", tete:"Lavande", coeur:"Fleur d'oranger", fond:"Vanille, Musc", isNew:false, isCoffret:false },
  { nom:"Miss Dior", marque:"Dior", prix:"82 000 FCFA", numprice:82000, ancien:"", img:"missdior.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Fresh","Musky"], rating:"4.5", votes:"980", desc:"Un bouquet floral délicat et moderne, signature du chic parisien.", tete:"Mandarine", coeur:"Rose", fond:"Musc blanc", isNew:false, isCoffret:false },
  { nom:"Burberry Her", marque:"Burberry", prix:"68 000 FCFA", numprice:68000, ancien:"", img:"burberryher.jpg", size:"100 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Fruity","Gourmand","Musky"], rating:"4.3", votes:"410", desc:"Un fruité gourmand, pétillant et lumineux.", tete:"Fraise", coeur:"Pivoine", fond:"Musc, Ambre", isNew:false, isCoffret:false },
  { nom:"Chloé", marque:"Chloé", prix:"72 000 FCFA", numprice:72000, ancien:"", img:"chloe.jpg", size:"75 ml", gender:"Femmes", type:"Eau De Parfum", notes:["Floral","Powdery","Cedar"], rating:"4.3", votes:"380", desc:"Une rose poudrée, élégante et naturelle.", tete:"Pivoine", coeur:"Rose", fond:"Cèdre", isNew:false, isCoffret:false },
  // ===== COFFRETS =====
  { nom:"Match Pink Collective", marque:"Maison Match", prix:"75 000 FCFA", numprice:75000, ancien:"95 000 FCFA", img:"matchpink.jpg", size:"5 pièces", gender:"Femmes", type:"Gift Sets", notes:["Gourmand","Floral"], rating:"4.3", votes:"95", desc:"Un coffret de douceur et de féminité : 5 pièces.", tete:"Coco", coeur:"Fleurs", fond:"Musc", isNew:false, isCoffret:true },
  { nom:"Coffret The Most Wanted", marque:"Azzaro", prix:"75 000 FCFA", numprice:75000, ancien:"105 000 FCFA", img:"azzarocoffret.jpg", size:"3 pièces", gender:"Hommes", type:"Gift Sets", notes:["Spicy","Vanilla","Woody"], rating:"4.5", votes:"180", desc:"Coffret 3 pièces Azzaro The Most Wanted.", tete:"Cardamome", coeur:"Toffee, Vanille", fond:"Bois ambré", isNew:false, isCoffret:true },
  { nom:"Ibraq Earth 300 ml", marque:"Ibraq Collection", prix:"95 000 FCFA", numprice:95000, ancien:"145 000 FCFA", img:"ibraqearth.jpg", size:"300 ml", gender:"Unisexe", type:"Gift Sets", notes:["Woody","Spicy","Amber"], rating:"4.5", votes:"140", desc:"Trois parfums inspirés d'Arabie saoudite.", tete:"Oud", coeur:"Épices", fond:"Ambre", isNew:false, isCoffret:true },
  { nom:"Coffret Boss Bottled", marque:"Hugo Boss", prix:"75 000 FCFA", numprice:75000, ancien:"95 000 FCFA", img:"bosscoffret.jpg", size:"3 pièces", gender:"Hommes", type:"Gift Sets", notes:["Fruity","Spicy","Vanilla"], rating:"4.2", votes:"320", desc:"Boss Bottled EDT 100 ml, Déodorant 75 ml et Gel douche 100 ml.", tete:"Pomme", coeur:"Cannelle", fond:"Vanille", isNew:false, isCoffret:true }
];

// ===== UTILITAIRES PARTAGÉS =====
window.AMOUR = {
  // Formater un prix
  formatPrice: n => (n || 0).toLocaleString('fr-FR') + ' FCFA',
  
  // Pourcentage de réduction
  discountPercent: p => {
    if (!p.ancien) return 0;
    const old = parseInt((p.ancien || '').replace(/\D/g, ''));
    const nw = p.numprice || 0;
    if (!old || old <= nw) return 0;
    return Math.round((old - nw) / old * 100);
  },
  
  // Générer étoiles
  starsHTML: rating => {
    const r = parseFloat(rating) || 4;
    const full = Math.floor(r);
    const half = (r - full) >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  },
  
  // Render une carte produit (HTML string)
  renderCard: p => {
    const disc = AMOUR.discountPercent(p);
    const badges = [];
    if (disc > 0) badges.push(`<span class="badge badge-promo">-${disc}%</span>`);
    if (p.isNew) badges.push(`<span class="badge badge-new">NOUVEAUTÉ</span>`);
    return `
      <div class="card" data-name="${p.nom}" data-brand="${p.marque}" data-price="${p.prix}" data-numprice="${p.numprice}" data-old="${p.ancien || ''}" data-size="${p.size}" data-img="${p.img}" data-desc="${p.desc}" data-top="${p.tete}" data-heart="${p.coeur}" data-base="${p.fond}" data-rating="${p.rating}" data-votes="${p.votes}" data-gender="${p.gender}" data-type="${p.type}" data-notes="${(p.notes || []).join(',')}" data-isnew="${p.isNew}" data-iscoffret="${p.isCoffret}">
        <div class="card-top">
          ${badges.length ? `<div class="badges">${badges.join('')}</div>` : ''}
          <img src="${p.img}" alt="${p.nom}" loading="lazy">
          <button class="card-cart-btn" onclick="event.stopPropagation();addToCart(this)" title="Ajouter au panier">🛒</button>
        </div>
        <div class="card-info">
          <div class="card-header-row">
            <div>
              <div class="card-name">${p.nom.toUpperCase()}</div>
              <div class="card-brand">${p.marque.toUpperCase()}</div>
              <div class="card-stars">${AMOUR.starsHTML(p.rating)} <span>(${p.votes})</span></div>
              <div class="card-size">${p.size}</div>
            </div>
            <div class="card-prices">
              ${p.ancien ? `<span class="old-price">${p.ancien}</span>` : ''}
              <span class="new-price">${p.prix}</span>
            </div>
          </div>
        </div>
      </div>`;
  }
};

// ===== PANIER (localStorage) =====
window.CART = {
  KEY: 'amour_cart',
  
  get: () => {
    try { return JSON.parse(localStorage.getItem(CART.KEY) || '[]'); }
    catch { return []; }
  },
  
  save: items => {
    localStorage.setItem(CART.KEY, JSON.stringify(items));
    CART.updateBadge();
  },
  
  add: (product, qty = 1) => {
    const items = CART.get();
    const idx = items.findIndex(i => i.nom === product.nom && i.marque === product.marque);
    if (idx > -1) items[idx].qty += qty;
    else items.push({ ...product, qty });
    CART.save(items);
    CART.openDrawer();
    if (typeof CART.showToast === 'function') CART.showToast(product.nom + ' ajouté au panier');
  },
  
  remove: (idx) => {
    const items = CART.get();
    items.splice(idx, 1);
    CART.save(items);
    CART.renderDrawer();
  },
  
  clear: () => {
    CART.save([]);
    CART.renderDrawer();
  },
  
  total: () => {
    return CART.get().reduce((sum, i) => sum + (i.numprice || 0) * i.qty, 0);
  },
  
  count: () => CART.get().reduce((sum, i) => sum + i.qty, 0),
  
  updateBadge: () => {
    const c = CART.count();
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = c;
      el.style.display = c > 0 ? 'inline-flex' : 'none';
    });
  },
  
  openDrawer: () => document.getElementById('cartDrawer')?.classList.add('open'),
  closeDrawer: () => document.getElementById('cartDrawer')?.classList.remove('open'),
  
  renderDrawer: () => {
    const grid = document.getElementById('cartItems');
    if (!grid) return;
    const items = CART.get();
    if (!items.length) {
      grid.innerHTML = '<p style="text-align:center;color:#777;padding:30px;">Votre panier est vide.</p>';
      document.getElementById('cartTotal').textContent = '0 FCFA';
      return;
    }
    grid.innerHTML = items.map((i, idx) => `
      <div class="cart-item">
        <img src="${i.img}" alt="${i.nom}">
        <div class="cart-item-info">
          <div class="cart-item-name">${i.nom}</div>
          <div class="cart-item-brand">${i.marque}</div>
          <div class="cart-item-price">${i.prix} × ${i.qty}</div>
        </div>
        <button class="cart-item-remove" onclick="CART.remove(${idx})">✕</button>
      </div>
    `).join('');
    document.getElementById('cartTotal').textContent = AMOUR.formatPrice(CART.total());
  },
  
  checkout: () => {
    const items = CART.get();
    if (!items.length) { alert('Votre panier est vide.'); return; }
    const payment = document.querySelector('input[name="payment"]:checked')?.value || 'WhatsApp';
    let msg = 'Bonjour AMOUR, je souhaite commander :\n\n';
    items.forEach((i, idx) => {
      msg += `${idx + 1}. ${i.nom} (${i.marque}) — ${i.size} × ${i.qty} = ${AMOUR.formatPrice((i.numprice || 0) * i.qty)}\n`;
    });
    msg += `\n*Total : ${AMOUR.formatPrice(CART.total())}*\n`;
    msg += `Mode de paiement souhaité : ${payment}\n`;
    msg += `Merci de me confirmer la disponibilité et les modalités.`;
    window.open('https://wa.me/22789004343?text=' + encodeURIComponent(msg), '_blank');
  }
};

// Init badge au chargement
document.addEventListener('DOMContentLoaded', () => {
  CART.updateBadge();
  CART.renderDrawer();
});
