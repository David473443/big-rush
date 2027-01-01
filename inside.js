// EXPLORE INSIDE: snap a photo (or pick a world), the phone works out what it is, and you race through its layers.
// Everything here has its own scene. The photo never leaves the phone: the recogniser files are in eyes/.
// Each world is 5 or 6 layers: [name, fact, wall colour 1, wall colour 2, wall pattern, things on the walls, things floating]
const WORLDS={
person:['Human body',[
['Skin','Skin is your biggest organ. An adult wears about two square metres of it, and the outer layer replaces itself about once a month.','#d9a07a','#b87452','bumps','hair',''],
['Fat layer','Just under the skin sits a soft layer of fat. It stores energy, keeps heat in and cushions you when you fall.','#ffd873','#f0a83c','cells','fat',''],
['Bloodstream','About five litres of blood go round your body roughly once every minute. The red discs carry oxygen, the white ones fight germs.','#c22a30','#7c0f1c','ribs','','red'],
['Inside a bone','Bone is not solid. Inside it is a light sponge of struts, and the marrow makes around two million new red blood cells every second.','#f3e3c3','#c99a72','cells','bone','red'],
['The brain','Your brain has about 86 billion nerve cells. It is about 2% of your weight but uses around 20% of your energy.','#f0a0b2','#b84d6c','folds','nerve','spark'],
['DNA','Most kinds of cell in your body hold about two metres of DNA, folded into a speck too small to see.','#3a2a7a','#14103a','strands','','dna']]],
mammal:['Animal',[
['Fur','Hair is one of the things that makes a mammal a mammal. It traps still air, which works like a blanket.','#b98a5c','#7c5433','strands','hair',''],
['Muscle','Muscles can only pull, never push. That is why they work in pairs, one to bend a leg and one to straighten it.','#c9463e','#8a1f22','strands','fibre',''],
['Heart and blood','Small animals have fast hearts. A mouse heart beats around 600 times a minute, an elephant heart only about 30.','#c22a30','#7c0f1c','ribs','','red'],
['Bones','Nearly every mammal has seven bones in its neck, from a tiny mouse to a giraffe.','#f3e3c3','#c99a72','cells','bone',''],
['DNA','The instructions for the whole animal are written in DNA with just four chemical letters: A, C, G and T.','#3a2a7a','#14103a','strands','','dna']]],
bird:['Bird',[
['Feathers','Feathers are made of keratin, the same stuff as your fingernails. Tiny hooks zip each feather into one smooth sheet.','#4f8fc4','#24507c','strands','feather','feather'],
['Flight muscle','The chest muscles that pull the wings down are the biggest in most birds that fly.','#c9463e','#8a1f22','strands','fibre',''],
['Air sacs','Birds breathe in a one way loop. Air sacs push fresh air through the lungs even while the bird breathes out.','#ffd0c4','#e58c86','cells','','bubble'],
['Hollow bones','Many bird bones are hollow with crossing struts inside, like the frame of a bridge. Light, but strong.','#f3e3c3','#c99a72','cells','bone',''],
['The egg','An eggshell has thousands of tiny holes, so the chick inside can breathe.','#fff0d2','#ffc35c','smooth','egg','bubble']]],
fish:['Fish',[
['Scales','Catfish have no scales. On many other fish they overlap like roof tiles and grow rings, which help to tell the fish’s age.','#6fa8b8','#356478','cells','scale',''],
['Muscle','A fish swims by bending blocks of muscle from side to side, one after another, like a wave passing along.','#f6b7a4','#d77a68','ribs','fibre',''],
['Gills','Gills are packed with thin red folds. Water flows over them and oxygen slips straight into the blood.','#c9303a','#7e1020','ribs','','bubble'],
['Swim bladder','Most bony fish carry a small bag of gas. More gas and they float up, less gas and they sink.','#dfeef2','#9fc2cc','smooth','','bubble'],
['Backbone','Fish were the first animals with a backbone. Every bird, lizard and person has a distant fish ancestor.','#f3e3c3','#c99a72','ribs','bone','']]],
reptile:['Reptile or frog',[
['Skin','Reptile scales are made of keratin, like fingernails. Frogs have no scales: they can breathe through their damp skin.','#6f9c4a','#3b6328','cells','scale',''],
['Muscle','These animals make little body heat of their own, so their muscles work best when they are warm.','#c9463e','#8a1f22','strands','fibre',''],
['The heart','Most reptiles and frogs have a heart with three rooms. Yours has four, and so does a crocodile’s.','#c22a30','#7c0f1c','ribs','','red'],
['Bones','A snake can have several hundred bones. Nearly all of them are backbone and ribs.','#f3e3c3','#c99a72','cells','bone',''],
['Eggs','Most reptile eggs have a leathery shell. Frog eggs have no shell at all, only jelly.','#fff0d2','#c9dba0','smooth','egg','bubble']]],
insect:['Insect or spider',[
['The shell','It wears its skeleton on the outside. To grow, it has to split the old shell and climb out.','#8a3a1c','#4a1a0c','cells','scale',''],
['Breathing tubes','Insects have no lungs. Air enters by holes and goes down tiny tubes. Many spiders have lungs.','#e8c79a','#a9744a','ribs','','bubble'],
['Strange blood','Insect blood is not red, because it does not carry oxygen. Spider blood does, and it is pale blue.','#a8c766','#5f8a3a','smooth','','drop'],
['The eye','Most insects have eyes made of many small lenses. Most spiders have eight simple eyes.','#7a2340','#2a0a1c','cells','lens','spark'],
['Growing up','Many insects change completely as they grow. A caterpillar takes itself apart inside the case and comes out a butterfly.','#fff0d2','#d8b070','smooth','egg','']]],
nest:['Ant nest',[
['The gate','Guards touch every visitor with their feelers. They know family by smell.','#b5683a','#5a2f18','bumps','ant',''],
['The tunnels','An ant can carry many times its own weight. If you could do that, you could lift a car.','#a65c32','#4a2614','ribs','ant','dust'],
['The food store','Some ants are farmers. Leafcutter ants grow fungus on chewed leaves and eat the fungus.','#8d6a3a','#4a3418','cells','leaf','ant'],
['The nursery','Workers move the eggs and young up and down all day to keep them at the right warmth.','#c48a56','#6a3a20','bumps','egg','ant'],
['The queen','One queen can lay eggs for years. A garden ant queen was kept alive for more than 28 years.','#9a3a2a','#3a100c','folds','ant','spark']]],
sea:['Sea creature',[
['Shell and skin','Snail shells are mostly the same material as chalk. Jellyfish have no shell.','#f0b79a','#c86f5c','ribs','scale',''],
['Salt water','A jellyfish is about 95% water. Out of the sea it goes flat like a wet plastic bag.','#4fb5d8','#1b5d94','smooth','','bubble'],
['Nerve net','Jellyfish and starfish have no brain. A net of nerves tells the body what to do.','#5a4aa8','#241a5a','strands','nerve','spark'],
['Tiny food','A lot of sea life eats plankton, living specks that drift on the current.','#2f8f8a','#0c4450','bumps','','seed'],
['New life','Sea animals often release thousands or millions of eggs, because only a few will survive.','#ffcdbb','#e0846c','cells','egg','bubble']]],
tree:['Tree',[
['Bark','Bark is the tree’s skin. It holds water in and helps keep out insects.','#8a5a38','#4f2f1b','cracks','',''],
['Food pipes','Just under the bark, thin pipes carry sugar from the leaves down to the roots.','#d9a860','#a86f34','strands','fibre','sugar'],
['Water pipes','The leaves pull water up from the roots. A big tree can lift hundreds of litres in one day.','#e6c68a','#b88848','strands','','drop'],
['The rings','Where seasons are clear, many trees add one ring a year. Palm trees have no yearly rings.','#d8a468','#8a5428','ribs','',''],
['Leaf factory','Leaves use sunlight, water and air to make sugar. They also let go of oxygen, the gas you need.','#7cc24a','#2f7a2a','cells','leaf','green']]],
flower:['Flower',[
['Petals','Petals are adverts. Many have markings bees can see but you cannot, leading to nectar.','#f08ab4','#c8447c','strands','petal',''],
['Pollen','Pollen grains are so tough that scientists find them in rocks millions of years old.','#ffd24a','#e08a1c','bumps','','pollen'],
['Nectar','Nectar is sugar water, a payment to insects for carrying pollen from flower to flower.','#ffb94a','#d8741c','smooth','','drop'],
['The stem','Inside the stem are bundles of pipes. Put a white flower in coloured water and it changes colour.','#8fce5c','#3f8a34','strands','fibre','drop'],
['The seed','Each seed is a baby plant packed with its own lunch, waiting for water.','#c89a5c','#7a4f28','cells','seed','']]],
plant:['Plant or vegetable',[
['Outer skin','A thin waxy coat stops the plant from drying out. That is why water rolls off a leaf.','#7cc24a','#3f8a34','smooth','leaf','drop'],
['Green cells','The green parts catch sunlight. They look green because green is the light they use least.','#6ab83e','#2a6e26','cells','','green'],
['The pipes','Plants have no heart. Water climbs because it evaporates from the leaves and pulls the rest up.','#cfe6a0','#7fae58','strands','fibre','drop'],
['Stored food','Roots and stems pack energy away as starch, the same thing in rice, yam and potatoes.','#f6e6b4','#d8b46a','cells','','starch'],
['Cell walls','Each cell sits in a stiff box of cellulose. Your body cannot digest it, so you call it fibre.','#b9dc84','#5f9a48','grid','','green']]],
fungus:['Mushroom',[
['The cap','A mushroom is not a plant. Fungi are closer relatives of animals than of plants.','#d8a47c','#9a5f3c','smooth','spot',''],
['The gills','Many mushrooms have thin sheets that drop billions of spores.','#f0dcc0','#c09a78','ribs','','pollen'],
['Hidden threads','The mushroom is only the fruit. The real body is a web of threads in soil or wood.','#efe6d4','#a8927a','strands','nerve',''],
['Tough walls','Its cell walls are made of chitin, the same material as an insect’s shell.','#e0c49a','#a87c50','cells','scale',''],
['Spores','A honey fungus in Oregon covers about nine square kilometres. It is one of the largest living things on Earth.','#7a5a8a','#2c1c3a','bumps','','pollen']]],
fruit:['Fruit',[
['The peel','The peel protects the fruit. Many fruits change colour to tell animals they are ready to eat.','#ff9a2e','#e0641c','bumps','',''],
['Soft flesh','In many fruits, starch turns into sugar as they ripen. So a ripe banana is sweeter than a green one.','#ffd07a','#f09a3c','cells','','sugar'],
['Juice','Most fruits are more than 80% water, held in millions of tiny bags that burst when you bite.','#ffb03c','#f0781c','cells','juice','drop'],
['The core','Sweet flesh is a trade: an animal eats the fruit and carries the seeds somewhere new.','#f6e2b0','#c89a5c','strands','seed',''],
['Sugar molecules','Fruit sugar is made of only three ingredients: carbon, hydrogen and oxygen.','#7a2a5a','#2c0c2c','smooth','','atom']]],
food:['Cooked food',[
['The crust','Brown crust comes from heat joining sugar and protein. That reaction makes hundreds of new smells and tastes.','#c9843c','#7c4418','cracks','',''],
['Air pockets','In bread, yeast eats sugar and burps out gas. The bubbles get trapped and the dough rises.','#f6e2b0','#d8b070','cells','','bubble'],
['Starch','Starch is a long chain of sugars. Chew bread long enough and it starts to taste sweet.','#fff0cc','#e0c084','bumps','','starch'],
['Protein strings','Protein is made of long folded chains. Cooking unfolds them, which is why an egg goes solid.','#f0b890','#b8683c','strands','fibre',''],
['Energy','A calorie is a measure of heat. Your body burns food slowly, without the flame.','#ff8a2e','#a82a10','smooth','spark','spark']]],
cup:['Cup, plate or pot',[
['The glaze','The shiny coat on pottery is a thin skin of glass, melted on in an oven called a kiln.','#dfeaf2','#8fb0c8','smooth','',''],
['Fired clay','Clay is tiny flat plates. Heat above about 600 degrees makes it hard for good.','#d8a884','#9c6444','cracks','','dust'],
['Tiny holes','Unglazed clay is full of tiny holes. Water slowly leaks out and cools the pot as it dries.','#c88a64','#7a4428','cells','','drop'],
['Hot and cold','Heat moves from your drink, through the wall, into your hand. It always travels from hot to cold.','#ff9a4a','#b8341c','ribs','','spark'],
['Water molecules','One sip of water holds more molecules than there are stars we can see with any telescope.','#3f9ad8','#123c7c','smooth','','water']]],
plastic:['Plastic',[
['Smooth skin','Many plastic things are made by pushing hot plastic into a mould, where it sets hard.','#58b8e0','#2472a8','smooth','',''],
['Long chains','Plastic is made of very long chains, like cooked spaghetti tangled together.','#7ad0e8','#2c84b0','strands','fibre',''],
['Made from oil','Most plastic starts as oil or gas, which began as sea life millions of years ago.','#3a3a44','#121218','smooth','','drop'],
['Slow to rot','Hardly anything in nature can eat plastic, so it breaks into smaller bits and stays for a very long time.','#9fb8a4','#4c6a5c','bumps','','starch'],
['Carbon atoms','Carbon can join four others at once. That is why it builds plastic, wood and you.','#3a2a6a','#120c2c','smooth','','atom']]],
phone:['Phone or computer',[
['The glass','Phone glass is soaked in hot salt. That squeezes its surface tight and makes it hard to crack.','#3a4a66','#10141f','smooth','',''],
['The pixels','The screen is millions of tiny red, green and blue lights. Mix all three and you see white.','#14161f','#05060a','grid','pixel',''],
['The battery','Charging pushes lithium from one side to the other. Using the phone lets it flow back.','#3c7a54','#123824','ribs','cell','spark'],
['The chip','A modern chip has billions of switches, each thousands of times thinner than a hair.','#1f6a4a','#0a2c20','grid','chip','spark'],
['Radio waves','Your calls and messages leave as invisible waves that travel at the speed of light.','#4a3aa8','#150f48','ribs','','ring'],
['Electrons','Each electron drifts slower than a snail. The push between them is what moves almost at light speed.','#103a6a','#040c20','smooth','','atom']]],
vehicle:['Vehicle',[
['The paint','Car paint is several layers: one against rust, one for colour and a clear one for shine.','#d8362a','#7c120c','smooth','',''],
['The engine','A petrol engine is a row of tiny explosions, thousands every minute, each pushing a piston.','#6a6e78','#26282e','ribs','piston','spark'],
['The gears','Low gears swap speed for strength. High gears swap strength for speed.','#8a8f9c','#3a3d46','grid','gear','gear'],
['The tyres','On a car, only a hand sized patch of each tyre touches the road.','#2c2c30','#0e0e10','grid','',''],
['Wires','A modern car can have more than a kilometre of wiring hidden inside it.','#2a3a5c','#0c1224','strands','wire','spark']]],
building:['Building',[
['The wall','Bricks are laid overlapping, so the weight spreads out instead of running down one crack.','#c0603c','#7c3420','grid','',''],
['Steel bones','Concrete is strong when squashed but weak when pulled. Steel rods inside do the pulling part.','#a8a8a4','#5c5c5a','cracks','beam',''],
['The pipes','Water comes up under pressure. Waste leaves with help from nothing more than gravity.','#4a8aa8','#1c4258','ribs','wire','drop'],
['The wiring','The switch on your wall does not make power. It only closes a gap so power can pass.','#3a3a4c','#121220','strands','wire','spark'],
['The foundation','Many tall buildings stand on piles, long posts set deep in the ground.','#8a6a4a','#3c2a1a','cracks','beam','dust']]],
wood:['Wooden or home item',[
['The varnish','Varnish is a clear skin that keeps water and dirt out of the wood.','#c8843c','#7c4418','smooth','',''],
['The grain','The lines in wood show how the tree grew, layer by layer.','#d8a060','#8a5428','strands','',''],
['Tiny straws','Under a microscope, wood is a bundle of empty straws. That is why it is light and can float.','#e6c08a','#a8743c','cells','fibre',''],
['The joints','Good joints lock like fingers. Some old temples in Japan were built with hardly any nails.','#b87840','#6a3c1c','grid','beam',''],
['Stored carbon','About half of dry wood is carbon the tree pulled out of the air.','#4a3a2a','#15100a','smooth','','atom']]],
cloth:['Clothes or fabric',[
['The weave','Woven cloth has threads going over and under. Knitted cloth, like a vest, has loops.','#5a7ad0','#2a3c84','grid','',''],
['One thread','A thread is many weak fibres twisted together. The twist is what makes it strong.','#7a98e0','#34509c','strands','fibre',''],
['The fibre','Cotton is the fluff around a seed. Wool is hair. Polyester is plastic, pulled thin.','#f0ece0','#b8ae98','strands','fibre','fluff'],
['The dye','Dye sticks to the fibre itself. Purple once came from sea snails and only the rich could wear it.','#a83ab0','#4a1060','smooth','','drop'],
['Long molecules','Cotton is long chains of sugar. It is the same material as paper and wood.','#3a2a6a','#120c2c','strands','','atom']]],
book:['Book or paper',[
['The cover','Early books were copied by hand. One could take months and cost as much as a house.','#8a2c2c','#3c0e10','smooth','',''],
['The pages','Stack up sheets until they are as tall as a door and you need about 20,000.','#fff6e0','#d8c8a4','ribs','page','page'],
['The ink','Ink is tiny specks of colour that sit on the paper and lock in as they dry.','#2a2a3a','#08080e','bumps','','drop'],
['Paper fibres','Most paper is wood mashed in water, spread thin and dried. The fibres hold together.','#f0e4c8','#b8a47c','strands','fibre',''],
['Ideas','Words on a page carry a thought from one brain to another, even hundreds of years later.','#5a3aa8','#1c0f4c','folds','nerve','spark']]],
metal:['Metal object',[
['The surface','Metal shines because loose electrons on its surface bounce light straight back.','#c8ccd6','#6a7080','smooth','',''],
['Rust or no rust','Iron rusts when it meets air and water. Stainless steel grows an invisible coat that stops it.','#b8683c','#5c2c18','cracks','','dust'],
['Metal grains','Metal is made of small crystals packed together. Hammering it squeezes them and makes it harder.','#9aa4b8','#444c60','cells','crystal',''],
['Sea of electrons','In metal, electrons wander freely. That is why it carries electricity and feels cold to touch.','#2c4a8a','#0a1434','smooth','','spark'],
['Born in a star','The iron in steel, and in your blood, was made by stars long before Earth existed.','#3a1a4a','#0c0414','smooth','star','atom']]],
music:['Musical instrument',[
['The body','A guitar string alone is quiet. The hollow body shakes with it and makes it louder.','#c87a34','#6a3610','strands','',''],
['The shake','All sound is shaking. Shake faster and the note goes higher.','#d8a04a','#7c5014','ribs','fibre','note'],
['Sound waves','Sound travels about 340 metres every second in air, and over four times faster in water.','#3a8ab8','#0f3654','ribs','','ring'],
['Your ear','Three tiny bones pass the sound into your ear. They are the smallest bones in your body.','#f0a48c','#b85a4c','folds','','note'],
['The feeling','Music you love makes your brain release dopamine, the same reward as good food.','#8a3aa8','#2c0c44','folds','nerve','spark']]],
ball:['Ball or toy',[
['The cover','A golf ball has hundreds of dimples. They help it fly about twice as far as a smooth one.','#f4f4f4','#a8b0bc','cells','',''],
['The lining','Layers of cloth and rubber keep the shape, so it is the same size on every side.','#e0c49a','#9a7448','grid','',''],
['Trapped air','In a football, air pushes out equally in all directions. That helps keep it round.','#9ad0f0','#3c7cb0','smooth','','bubble'],
['The bounce','When it lands, it squashes like a spring and then pushes back. Some energy turns into heat.','#ff9a3c','#b84414','ribs','spring',''],
['Rubber chains','Rubber is long coiled chains. Pull and they straighten, let go and they coil up again.','#3a3a4c','#101018','strands','fibre','atom']]],
clock:['Clock or watch',[
['The face','Sixty minutes in an hour comes from ancient Babylon, where people counted in sixties.','#f4ecd8','#b8a888','smooth','',''],
['The gears','Each gear turns the next at a different speed, so one spring can move three hands.','#d8a83c','#7c5410','grid','gear','gear'],
['The spring','Winding a watch stores the work of your fingers in a tight coil and lets it out slowly.','#a8b0bc','#4c5462','ribs','spring',''],
['The crystal','Most modern clocks count a piece of quartz that shakes 32,768 times every second.','#8ad0e8','#2c6c90','cells','crystal','crystal'],
['Atomic time','The best clocks count ticks of atoms. They lose under a second in a billion years.','#2a2a6a','#08081c','smooth','','atom']]],
glass:['Glass or lens',[
['The surface','Glass is mostly melted sand. Lightning can make it too, when it strikes a beach.','#bfe4ec','#5c9cb0','smooth','',''],
['Bending light','Light slows down inside glass and bends. Glasses and cameras use that bend to make a sharp picture.','#9ad8e8','#3c88a8','smooth','lens','ring'],
['No pattern','Most solids have atoms in neat rows. In glass they are jumbled, like a crowd frozen in place.','#7ab8c8','#2c6478','cells','crystal',''],
['Colours hidden','White light is every colour mixed. The edge of a piece of glass can split them into a rainbow.','#7a4ac0','#20104c','ribs','pixel','spark'],
['Atoms','Light can pass through glass because its electrons cannot soak up the colours that you see.','#123c5c','#040f1c','smooth','','atom']]],
earth:['Land or volcano',[
['The soil','One teaspoon of good soil can hold more living things than there are people on Earth.','#7a5030','#3c2414','bumps','seed','dust'],
['The crust','The ground is a thin shell. Compared with the whole Earth it is thinner than an apple’s skin.','#a87c58','#543824','cracks','crystal',''],
['The mantle','Below is hot rock that creeps about as fast as your nails grow. Continents move too.','#d8541c','#7c1c08','folds','lava','lava'],
['Outer core','Here the iron is liquid. As it swirls it makes the magnetic field that turns a compass.','#ff9a1c','#d83c08','smooth','lava','lava'],
['Inner core','The centre is about as hot as the surface of the Sun, but the squeeze keeps it solid.','#ffe08a','#ff9a2c','cells','crystal','star']]],
water:['Water or beach',[
['The surface','Water pulls itself together into a stretchy skin. Some insects can walk on it.','#6ad0e8','#2484b8','smooth','','bubble'],
['Sunlight zone','Most sea life lives in the top 200 metres, where light still reaches.','#2c9cd0','#0f5a94','smooth','leaf','bubble'],
['Twilight zone','Below 200 metres the blue fades. Many animals here make their own light.','#1a4a8c','#08204c','bumps','','spark'],
['The deep','At the deepest point the weight of water is like many jumbo jets standing on you.','#0c1c44','#03081c','cracks','','spark'],
['Water molecules','The water you drink is older than the dinosaurs. It has been rain, sea and ice many times.','#3f9ad8','#123c7c','smooth','','water']]],
thing:['Anything else',[
['The surface','Nothing is truly smooth. Zoom in far enough and a mirror looks like a mountain range.','#b8a890','#6a5c4c','bumps','',''],
['The grain','Many solid things, like rock and wood, are made of small grains or fibres.','#c89a6a','#6e4a2c','cells','','dust'],
['Molecules','Atoms join hands in groups called molecules. Change the grouping and you get a new material.','#4aa88a','#14503c','bumps','','water'],
['Atoms','Atoms are so small that a line of ten million of them is only about a millimetre long.','#4a3aa8','#140f44','smooth','','atom'],
['The nucleus','If an atom were as big as a football stadium, its centre would be about the size of a marble.','#a82a5c','#2c0818','smooth','','star']]]};
const READY=['nest','person','phone','tree','earth','fruit'];
// which world each of the 1,000 things the recogniser knows belongs to
const CATN={cup:'438,441,463,469,503,504,505,521,544,550,567,572,618,647,653,659,666,712,738,766,773,804,809,813,828,849,868,876,883,896,899,909,923,960,966,967,968,969,925',plastic:'440,584,585,591,631,680,692,711,720,728,731,735,737,793,797,838,898,901,907,948.5,529',phone:'409.5,475.5,481,482,485,487,508,527,528,531,545,589,590,592,593.5,598,605,613,620,622.5,632,650,651,662,664,673,688,707,713,732,742,745,754,755,759,760,761,782,810,811,844,848,851,859,878,897,916,548,534,740,786,882,827,886,480,800,571,704,606,521.5',vehicle:'403,404,405,407,408,436,444,450,466,468,472,475,479,484,510,511,517,535,537,547,554,555,561,565,569,573,575,576,586,595,603,609,612,621,625,627,628,654,656,657,660,661,665,670,671,675,690,694,705,717,730,734,744,751,757,779,780,791,802,803,812,814,817,820,829,833,847,856,864,866,867,870,871,874,880,895,908,913,914,690,686',building:'410,415,424,425,437,442,448,449,454,460,467,483,497,498,500,509,525,536,538,540,557,562,580,582,624,634,637,640,649,663,668,682,698,706,718,727,733,743,762,788,799,819,821,825,829.5,832,839,858,860,865,873,877,888,900,915,919,920,970.5,417.5,424.5,646,483,912,716,489',wood:'406,416,421,423,427,431,453,462,470,478,492,493,495,516,519,520,526,532,559,564,588,602,633.5,644,645,648,696,702,703,709,710,719,729,736,756,761.5,765,785.5,789,790,831,846,857,861,863,892.5,894,910,553,556,594.5,748.5,619,750.5',cloth:'399,400,411,414,419,430,433,434,439,443,445,451,452,457,459,474,496,501,514,515,533,539,552,560,568,578,597,601,608,610,614,615,616,617,630,636,638,639,643,652,655,658,667,669,678,689,691,697,701,715,721,724,735,741,747,748,750,770,774,775,785,787.5,793,794,796,797,806,808,823.5,824,830,834,840,841,842,854,869,879,885,887,893,903,904,905,906,911,518,435.5,788.5,999,700,529,502,850,461,465',book:'446,549,611,681,692,917,918,921,922,697.5,769',metal:'412,413,422,428,435,447.5,464,471,473,477,488,490,491,499,506,507,512,524,543,570,583,587,596,600,607.5,623,626,629.5,635,676,677,679,695,714,739,744,749,758,763,764,767.5,771,772,777,778,783,784,787,792,795,798,801,805.5,818,845,862,872,881.5,884,902,910.5,922.5,523,563,418,767,726,753,629,551',music:'401,402,420,432,486,494,513,541,542,546,558,566,577,579,593,594,641,642,683,684,687,699,776,822,875,881,889',ball:'417,429,522,574,722,723,746,752,768,805,843,852,890,574,607,971,677.5',clock:'398,409,426,530,604,685,781,826,835,892,674',glass:'447,604.5,622,633,836,837,907,606.5,823,674.5,807',earth:'970,972,976,979,980,974',water:'973,975,977,978,983.5,815.5',insect:'599,815',flower:'984,985,986',tree:'988,990,853',plant:'936,937,938,939,940,941,942,943,944,945,946,958,987,989',fungus:'947,991,992,993,994,995,996,997',fruit:'948,949,950,951,952,953,954,955,956,957',food:'924,926,927,928,929,930,931,932,933,934,935,959,961,962,963,964,965',person:'981,982,983,998.5'};
let CATM=null;const catOf=i=>{if(!CATM){CATM={};for(const k in CATN)for(const n of CATN[k].split(','))if(!(n in CATM))CATM[n]=k}
 if(i<7||i>388&&i<398)return'fish';if(i<25||i>79&&i<101||i>126&&i<147)return'bird';if(i<69)return'reptile';if(i<80)return'insect';if(i>106&&i<127||i>326&&i<330)return'sea';if(i>299&&i<327)return'insect';if(i<389)return'mammal';if(i===998)return'plant';return CATM[i]||'thing'};
const WORDS={nest:'anthill ant nest colony',person:'person human man woman boy girl baby face selfie me hand eye foot head hair friend people body finger ear nose mouth',mammal:'animal dog cat goat cow sheep horse lion rat rabbit pig monkey elephant mouse donkey camel tiger giraffe puppy kitten',bird:'bird chicken hen duck parrot pigeon eagle owl turkey feather',fish:'fish tilapia catfish shark tuna',reptile:'lizard snake frog toad gecko crocodile tortoise turtle',insect:'insect ant bee fly mosquito cockroach spider butterfly beetle wasp cricket grasshopper',sea:'crab prawn shrimp snail shell jellyfish starfish octopus periwinkle',tree:'tree palm wood log branch',flower:'flower rose hibiscus daisy sunflower',plant:'plant leaf grass vegetable yam cassava potato tomato onion pepper carrot cabbage corn maize ugu okra',fungus:'mushroom fungus',fruit:'fruit apple banana orange mango pineapple lemon lime watermelon grape pawpaw papaya avocado coconut pear guava',food:'food bread rice cake pizza burger meat egg biscuit noodles beans stew soup snack chips chocolate sweet',cup:'cup mug plate bowl pot kettle jug spoon coffee tea glass drink',plastic:'bottle plastic bag bucket toothbrush comb container pen biro',phone:'phone iphone laptop computer tv television charger tablet keyboard remote camera speaker headphones earpiece screen fan fridge battery',vehicle:'car bus truck bike bicycle motorcycle plane train boat ship tricycle van wheel tyre',building:'house building hotel church mosque school bridge shop wall gate office door window',wood:'table chair bed desk cupboard door shelf broom furniture box',cloth:'shirt cloth clothes trouser jeans shoe slippers bag cap hat dress sock towel curtain pillow sandal sneaker',book:'book paper bible notebook newspaper magazine money card letter',metal:'key knife fork hammer nail scissors padlock coin chain spanner metal ring',music:'guitar drum piano trumpet flute violin keyboard microphone',ball:'ball football basketball toy balloon doll',clock:'clock watch time',glass:'glasses lens mirror bulb glass sunglasses',earth:'rock stone mountain volcano sand soil ground hill',water:'water sea river beach ocean rain ice lake'};
const wordCat=w=>{w=w.toLowerCase().trim();const all=w.split(/[^a-z]+/).filter(Boolean),t=[...all].reverse();for(const a of t)for(const b of[a,a.replace(/s$/,''),a.replace(/es$/,'')])for(const k in WORDS)if(WORDS[k].split(' ').includes(b))return k;if(window.EYES_){const i=EYES_.findIndex(n=>n.toLowerCase()===w);if(i>=0)return catOf(i)}return null};

const INS=(()=>{const N={on:0};const SL=250,ST=2; // metres per layer, metres per path step
let sc=null,lamp,rim,grp,PA=[],TA=[],LEN2=0,LY=[],W_=null,discs=[],movers=[],cn=[],coinI,cars=[],q={},card,cl=0,tEnd=0,seed=1,photo=null,pics=null,name='',info='',lastS=0,shad;
const X=new T.Vector3(),Yv=new T.Vector3(),Z=new T.Vector3(),O=new T.Vector3(),TT=new T.Vector3(),MM=new T.Matrix4(),SS=new T.Vector3(),UPV=new T.Vector3(0,1,0);
// where the middle of the tunnel is, and which way it points
const at=(s,o=O,t=TT)=>{const k=clamp(s/ST,0,PA.length-1.001),i=floor(k),f=k-i;o.lerpVectors(PA[i],PA[i+1],f);t.lerpVectors(TA[i],TA[i+1],f).normalize();return o};
const rad=s=>{const k=((s%SL)+SL)%SL,e=min(k,SL-k);return 9.4+sin(s*.021)*1.3+sin(s*.053+2)*.7-3.1*(1-smooth(clamp(e/34,0,1)))};
// a place on the wall: angle 0 is the floor. Gives position, and the axes right, up (to the middle), back
const wall=(s,a,h,m=MM)=>{at(s);X.crossVectors(TT,UPV).normalize();Yv.crossVectors(X,TT);const c=cos(a),n=sin(a),r=rad(s)-h;SS.copy(O).addScaledVector(X,n*r).addScaledVector(Yv,-c*r);const ux=-n,uy=c;Z.copy(X).multiplyScalar(ux).addScaledVector(Yv,uy);X.crossVectors(TT,Z).normalize();m.makeBasis(X,Z,TT.clone().negate());m.setPosition(SS);return m};
// wall patterns: returns [how far the wall sticks in, colour mix 0 to 1]
const cell=(x,y)=>{let b=9;const ix=floor(x),iy=floor(y);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const cx=ix+i+noise((ix+i)*3.7+9,(iy+j)*5.1)*.9,cy=iy+j+noise((ix+i)*2.3,(iy+j)*4.9+7)*.9,d=hypot(x-cx,y-cy);if(d<b)b=d}return b};
const PAT={smooth:(s,a)=>{const k=noise(s*.07,a*1.6);return[k*.5,k]},bumps:(s,a)=>{const k=noise(s*.45,a*4),b=noise(s*.1,a*1.3);return[k*.9,k*.7+b*.3]},cells:(s,a)=>{const d=cell(s*.3,a*2.55);return[max(0,.75-d)*1.5,clamp(d*1.15,0,1)]},ribs:(s,a)=>{const k=abs(sin(s*.42+noise(a*2,s*.05)*1.5));return[(1-k)*(1-k)*1.3,k*.8]},folds:(s,a)=>{const k=abs(sin(a*5+sin(s*.35)*1.7+noise(s*.12,a*2)*6));return[k*1.3,1-k]},strands:(s,a)=>{const k=abs(sin(a*12+noise(s*.06,a)*5));return[k*.7,noise(a*9,s*.04)*.7+(1-k)*.3]},grid:(s,a)=>{const r=floor(s/3.1),u=(s/3.1)%1,w=(a*3.2+(r%2)*.5+40)%1,e=min(u,1-u,w,1-w);return[e>.1?.35:0,e>.1?noise(r*3.3,floor(a*3.2+(r%2)*.5)*2.7)*.55:1]},cracks:(s,a)=>{const k=abs(noise(s*.2,a*2.6)-.5)*2;return[k<.1?0:.5+noise(s*.5,a*5)*.5,k<.1?1:noise(s*.3,a*3)*.6]}};
const B=(n,f)=>M('in_'+n,()=>model(f()));
const ARC=(r,t,a)=>new T.TorusGeometry(r,t,6,12,a);
// things on the walls and in the air. They stand with y pointing away from the wall
const D={hair:()=>B('hair',()=>[0,1,2].map(i=>[ARC(3.4,.13-.02*i,1.3).rotateY(i*2.1),i?'#4a2a18':'#6a4028',i*.5-3.1,-.3,i*.4])),fat:()=>B('fat',()=>[[ball(1.2,12,9),'#ffe08a',0,.6],[ball(.9,12,9),'#ffc95a',1.3,.4,.5],[ball(.8,12,9),'#ffd573',-.9,.4,.9]]),red:()=>M('in_red',()=>model([[lathe([[0,-.14],[.5,-.2],[.85,-.3],[1.05,0],[.85,.3],[.5,.2],[0,.14]],18),'#e02a2a']])),bone:()=>B('bone',()=>[[ARC(2,.34,PI),'#fff0d4',0,-.3],[cyl(.24,.34,2.2,8),'#f0d8b4',.5,.8,0,.5,0,.5],[cyl(.2,.3,2.4,8),'#fff0d4',-.7,.9,.3,-.4,0,-.4]]),nerve:()=>B('nerve',()=>[[lump(ball(.7,12,9),.3),'#ffd66a',0,1.5],[cyl(.12,.3,1.8,7),'#ffcf5a',0,.5],[cyl(.05,.14,2,6),'#ffe08a',.8,2.2,0,0,0,-.9],[cyl(.05,.14,2,6),'#ffe08a',-.8,2.2,.2,.3,0,.9],[cyl(.05,.12,1.7,6),'#ffe08a',0,2.3,-.8,-.9]]),
dna:()=>B('dna',()=>{const p=[];for(let i=0;i<18;i++){const t=i*.42,y=(i-8.5)*.42,c=cos(t),s=sin(t);p.push([ball(.26,8,6),'#ffc62e',c*1.1,y,s*1.1],[ball(.26,8,6),'#4ad8ff',-c*1.1,y,-s*1.1]);if(i%2)p.push([cyl(.08,.08,2.1,5),['#ff6a8a','#8aff9a','#ffffff'][i%3],0,y,0,0,-t,PI/2])}return p}),feather:()=>B('feather',()=>[[cyl(.03,.07,3.4,6),'#f4f0e4',0,1.5],[ball(1,10,8).scale(.48,1.5,.05),'#7ab8f0',0,1.9],[ball(1,10,8).scale(.3,1.1,.07),'#d8ecff',.05,1.5]]),egg:()=>B('eggb',()=>[[ball(.8,14,10).scale(1,1.3,1),'#fff6e2',0,.9],[ball(.7,14,10).scale(1,1.3,1),'#fdeccc',1.4,.7,.4],[ball(.65,14,10).scale(1,1.3,1),'#fff6e2',.3,.7,1.4]]),scale:()=>B('scale',()=>[0,1,2].map(i=>[ball(1.2,14,8).scale(1,.18,1.1),['#ffffff','#e4dccc','#cfc4b0'][i],(i-1)*1.3,.3,(i%2)*1.1,-.35])),
leaf:()=>B('leafi',()=>[[ball(1.5,14,8).scale(.55,.08,1),'#8ade4a',0,1.6,0,-.5],[cyl(.05,.08,1.6,6),'#5a9a34',0,.7,.5,.3],[ball(1.1,14,8).scale(.55,.08,1),'#6ac23a',1,1.1,.3,-.4,1]]),petal:()=>B('petal',()=>[0,1,2,3,4].map(i=>[ball(1,12,8).scale(.6,.12,1.1).translate(0,0,1),i%2?'#ffb0d0':'#ff90bc',0,1,0,-.35,i*1.257]).concat([[ball(.5,12,8),'#ffd23a',0,1.1]])),seed:()=>B('seedi',()=>[[ball(.6,12,9).scale(.7,1.4,.5),'#7a4a22',0,.8],[ball(.5,12,9).scale(.7,1.4,.5),'#9a6232',1,.6,.3,0,0,.5]]),
crystal:()=>B('cry',()=>[[cyl(.05,.6,2.8,6),'#d8f4ff',0,1.2],[cyl(.05,.42,1.9,6),'#a8dcf4',.7,.8,.1,0,0,-.5],[cyl(.05,.38,1.6,6),'#eefaff',-.6,.7,.2,.2,0,.5]]),fibre:()=>B('fibre',()=>[[cyl(.2,.2,13,7).rotateX(PI/2),'#fff2dc',0,.5],[cyl(.15,.15,11,7).rotateX(PI/2),'#f0d8b8',.7,.3,1.4,0,.05],[cyl(.17,.17,12,7).rotateX(PI/2),'#ffe8cc',-.7,.4,-1,0,-.05]]),wire:()=>B('wire',()=>[['#ff5a3c',0],['#ffc62e',.5],['#3ca8ff',1]].map(([c,x])=>[cyl(.17,.17,14,8).rotateX(PI/2),c,x-.5,.35])),
chip:()=>B('chip',()=>{const p=[[box(3,.5,3),'#14161c',0,.45],[box(1.5,.1,1.5),'#c8ccd6',0,.75]];for(let i=0;i<6;i++)for(const k of[-1,1])p.push([box(.22,.14,.7),'#ffc62e',-1.2+i*.48,.2,k*1.75],[box(.7,.14,.22),'#ffc62e',k*1.75,.2,-1.2+i*.48]);return p}),cell:()=>B('bat',()=>[[cyl(.8,.8,3,16),'#2fb86a',0,1.6],[cyl(.82,.82,.6,16),'#14161c',0,.5],[cyl(.3,.3,.4,12),'#e8ecf4',0,3.3]]),piston:()=>B('pist',()=>[[cyl(.95,.95,1.1,18),'#d8dce6',0,2],[cyl(.97,.97,.14,18),'#3a3d46',0,2.3],[cyl(.25,.25,1.8,8),'#9aa0ae',0,.8]]),gear:()=>B('gear',()=>{const p=[[torus(1.25,.34,8,22),'#e8b84a'],[cyl(.45,.45,.5,12).rotateX(PI/2),'#c8ccd6'],[box(2.4,.3,.3),'#c8902c'],[box(.3,2.4,.3),'#c8902c']];for(let i=0;i<12;i++)p.push([box(.36,.42,.5).translate(0,1.68,0),'#e8b84a',0,0,0,0,0,i*PI/6]);return p}),
spring:()=>B('spring',()=>{const p=[];for(let i=0;i<46;i++){const t=i*.55;p.push([ball(.2,7,5),'#d8dce6',cos(t),i*.075,sin(t)])}return p}),beam:()=>B('beam',()=>[[box(1.2,.2,9),'#8a929e',0,.3],[box(.2,1.2,9),'#6a727e',0,.9],[box(1.2,.2,9),'#8a929e',0,1.5]]),page:()=>B('page',()=>[0,1,2,3].map(i=>[box(2.1,.05,2.9),i%2?'#ffffff':'#f0e6cc',0,.5+i*.22,0,0,i*.16-.2])),note:()=>B('note',()=>[[ball(.5,12,8).scale(1,.75,.6),'#ffd23a',-.4,0],[cyl(.08,.08,2.2,6),'#ffd23a',.05,1.1],[box(.9,.35,.14),'#ffd23a',.5,2,0,0,0,-.4]]),lens:()=>B('lens',()=>[[cyl(1,1.15,.7,6),'#3a1626',0,.3],[ball(.95,14,10).scale(1,.6,1),'#ff9a5c',0,.6]]),juice:()=>B('juice',()=>[[ball(.9,12,9).scale(.7,1.7,.7),'#ffc24a',0,1],[ball(.8,12,9).scale(.7,1.7,.7),'#ffab2e',1.1,.8,.4,.2,0,-.3]]),spot:()=>B('spot',()=>[[ball(1.1,14,8).scale(1,.3,1),'#fff4e0',0,.2],[ball(.6,12,8).scale(1,.3,1),'#fff4e0',1.8,.15,.8]]),ant:()=>antG(0),
bubble:()=>B('bub',()=>[[ball(.75,16,12),'#c8f0ff'],[ball(.2,8,6),'#ffffff',-.35,.4,.5]]),drop:()=>B('drp',()=>[[ball(.6,14,10),'#5cc0ff'],[cone(.5,.9,14),'#5cc0ff',0,.65]]),sugar:()=>B('sug',()=>[[box(.9,.9,.9),'#ffffff',0,0,0,.4,.5,.3]]),starch:()=>B('sta',()=>[[lump(ball(.8,12,9),.25),'#fff6e0']]),green:()=>B('gre',()=>[[ball(1,14,10).scale(1.2,.6,.8),'#4fc23a'],[cyl(.5,.5,.3,12),'#2a8a24',0,.45],[cyl(.45,.45,.3,12),'#2a8a24',.45,.35]]),pollen:()=>B('pol',()=>{const p=[[ball(.65,12,9),'#ffd23a']];for(let i=0;i<14;i++){const y=1-i/6.5,r=Math.sqrt(max(0,1-y*y)),t=i*2.4;p.push([ball(.15,6,5),'#ff9a1c',cos(t)*r*.72,y*.72,sin(t)*r*.72])}return p}),fluff:()=>B('flu',()=>[[lump(ball(.9,12,9),.5,2),'#ffffff']]),dust:()=>B('dus',()=>[[lump(ball(.4,8,6),.5),'#e0b888']]),
water:()=>B('h2o',()=>[[ball(.8,16,12),'#ff4a3c'],[ball(.5,14,10),'#ffffff',.75,.5],[ball(.5,14,10),'#ffffff',-.75,.5]]),atom:()=>B('atm',()=>{const p=[[ball(.3,10,8),'#ff5a4a',.16,.1],[ball(.3,10,8),'#5a9aff',-.16,.05,.1],[ball(.3,10,8),'#ff5a4a',0,-.18,-.1]];for(let i=0;i<3;i++){const g=()=>torus(1.5,.035,5,40);p.push([g(),'#bfe4ff',0,0,0,PI/2+i*1.05,i*.9])}p.push([ball(.17,8,6),'#ffe04a',1.5,0,0],[ball(.17,8,6),'#ffe04a',-.75,1.1,.7]);return p})};
const GL={spark:['#ffe27a',.16],star:['#ffd88a',.55],lava:['#ff7a1c',.7],ring:['#8ad8ff',0],pixel:['',.3]};
const gGeo=k=>k==='ring'?M('in_ring',()=>model([[torus(3.4,.07,6,48),GL.ring[0]],[torus(2.6,.05,6,48),'#d8f2ff',0,0,.9]])):k==='pixel'?M('in_pix',()=>model([['#ff2a2a',-.7],['#2aff4a',0],['#3a6aff',.7]].map(([c,x])=>[box(.5,.3,1.5),c,x,.5]))):M('in_'+k,()=>model([[k==='lava'?lump(ball(GL[k][1],10,8),.5):ball(GL[k][1],8,6),GL[k][0]]]));
const geo=k=>GL[k]?gGeo(k):D[k]();let mw,mg,md,gold;
// plain materials never get told where the camera is, so the sky haze would paint them white
const clear=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','')};m.customProgramCacheKey=()=>'nohaze';return m};function mats(){if(md)return;md=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.04,envMapIntensity:.5});mw=new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:0,envMapIntensity:.16});mg=clear(new T.MeshBasicMaterial({vertexColors:true}));gold=clear(new T.MeshBasicMaterial({color:C('#ffb31a'),side:T.DoubleSide}))}
function path(len){PA=[];TA=[];const r=rng(seed),p=[r()*6,r()*6,r()*6,r()*6],o=new T.Vector3();for(let s=0;s<=len;s+=ST){const k=smooth(clamp((s-30)/70,0,1)),y=(sin(s*.011+p[0])*1.15+sin(s*.0047+p[1])*1.5)*k,v=(sin(s*.017+p[2])*.34+sin(s*.0071+p[3])*.24)*k;const t=new T.Vector3(sin(y)*cos(v),sin(v),-cos(y)*cos(v));PA.push(o.clone());TA.push(t);o.addScaledVector(t,ST)}}
function tube(i,L){const a0=i*SL,n=SL/2,m=44,P2=[],C2=[],U2=[],I=[],c1=C(L[2]),c2=C(L[3]),f=PAT[L[4]],pic=i===0&&photo,c=new T.Color(),p=new T.Vector3(),wh=C('#fff3d0');for(let x=0;x<=n;x++){const s=a0+x*2;at(s);const o=O.clone(),t=TT.clone(),r1=new T.Vector3().crossVectors(t,UPV).normalize(),u1=new T.Vector3().crossVectors(r1,t),R0=rad(s);for(let j=0;j<=m;j++){const a=(j%m)/m*2*PI,A=a>PI?a-2*PI:a,road=1-smooth(clamp((abs(A)-.7)/.3,0,1));let[h,k]=f(s,a<PI?a:2*PI-a);h*=(1-road)*min(1,x/4,(n-x)/4);const R1=R0-h+.02;p.copy(o).addScaledVector(r1,sin(a)*R1).addScaledVector(u1,-cos(a)*R1);P2.push(p.x,p.y,p.z);if(pic){c.setRGB(1,1,1);if(road>.5)c.multiplyScalar(.8)}else{c.copy(c1).lerp(c2,clamp(k,0,1));if(road>0)c.lerp(wh,road*.1)}C2.push(c.r,c.g,c.b);U2.push(a/PI*1.5,s/20)}}
 for(let x=0;x<n;x++)for(let j=0;j<m;j++){const a=x*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('color',new T.Float32BufferAttribute(C2,3));g.setAttribute('uv',new T.Float32BufferAttribute(U2,2));g.setIndex(I);g.computeVertexNormals();
 let mt=mw;if(pic){const t=new T.CanvasTexture(photo);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=4;mt=mw.clone();mt.map=t;mt.emissive=new T.Color(.3,.3,.3);mt.emissiveMap=t;own.push(t,mt)}const ms=new T.Mesh(g,mt);ms.frustumCulled=false;ms.i=i;own.push(g);grp.add(ms);
 // gold edges and arrows painted on the floor
 const e=[],ei=[],v=new T.Vector3(),pt=(s,a)=>{wall(s,a,.2);e.push(SS.x,SS.y,SS.z)};for(const k of[-.66,.6])for(let x=0;x<=n;x++){pt(a0+x*2,k);pt(a0+x*2,k+.06);if(x<n){const b=e.length/3-2;ei.push(b,b+1,b+2,b+2,b+1,b+3)}}for(let s=a0+12;s<a0+SL-8;s+=24)for(const k of[-1,1]){const b=e.length/3;pt(s,k*.2);pt(s+1.5,k*.2);pt(s+2.2,0);pt(s+3.7,0);if(k<0)ei.push(b,b+2,b+1,b+1,b+2,b+3);else ei.push(b,b+1,b+2,b+1,b+3,b+2)}const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(e,3));g2.setIndex(ei);const gm=new T.Mesh(g2,gold);gm.frustumCulled=false;gm.i=i;own.push(g2);grp.add(gm);return ms}
let own=[];
// a sheet across the tunnel that breaks into pieces when you drive through
function disc(s,tex,r0){const n=9,P2=[],U2=[],I=[],q2=[];wall(s,0,0);const m=new T.Matrix4().copy(MM),r=rad(s)+.6;at(s);m.setPosition(O);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const b=q2.length*4;for(const[x,y]of[[0,0],[1,0],[1,1],[0,1]]){const u=(i+x)/n,v=(j+y)/n;P2.push((u-.5)*2*r,(v-.5)*2*r,0);U2.push(u,v)}I.push(b,b+1,b+2,b,b+2,b+3);const x=(i+.5)/n-.5,y=(j+.5)/n-.5;q2.push({v:[x*16+(random()-.5)*5,y*16+(random()-.5)*5,-(18+random()*22)],c:[x*2*r,y*2*r],w:[(random()-.5)*9,(random()-.5)*9]})}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('uv',new T.Float32BufferAttribute(U2,2));g.setIndex(I);const mt=clear(new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true})),o=new T.Mesh(g,mt);o.applyMatrix4(m);o.frustumCulled=false;grp.add(o);own.push(g,mt,tex);return{s,o,q:q2,h:r/n,t:-1}}
function shatter(d,dt){d.t+=dt;if(d.t>1.5){d.o.visible=false;return}const a=d.o.geometry.attributes.position,h=d.h*(1-d.t*.45);d.q.forEach((p,i)=>{const e=d.t,x=p.c[0]+p.v[0]*e,y=p.c[1]+p.v[1]*e-5*e*e,z=p.v[2]*e,A=p.w[0]*e,E=p.w[1]*e;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,v],k)=>a.setXYZ(i*4+k,x+u*h*cos(A),y+v*h*cos(E),z+u*h*sin(A)+v*h*sin(E)))});a.needsUpdate=true;d.o.material.opacity=clamp(1.5-d.t,0,1)}
const tx=(f)=>{const c=document.createElement('canvas');c.width=c.height=512;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
const gate=(L,i,n)=>tx(g=>{const r=g.createRadialGradient(256,256,30,256,256,300);r.addColorStop(0,L[2]);r.addColorStop(1,L[3]);g.fillStyle=r;g.fillRect(0,0,512,512);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=7;for(let k=1;k<5;k++){g.beginPath();g.arc(256,256,k*58,0,7);g.stroke()}g.fillStyle='rgba(8,9,13,.82)';g.fillRect(0,186,512,140);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffc62e';g.font='800 34px "Barlow Condensed",Arial';g.fillText(i<n?'LAYER '+(i+1)+' OF '+n:'WELL DRIVEN',256,212);let z=90;g.fillStyle='#fff';do g.font=`italic 800 ${z-=4}px "Barlow Condensed",Arial`;while(g.measureText(L[0].toUpperCase()).width>440);g.fillText(L[0].toUpperCase(),256,274)});
function scatter(L,i){const r=rng(seed+i*77),a0=i*SL;const put=(k,wallOn)=>{if(!k)return;const walk=k==='ant',n=walk?16:GL[k]?(k==='ring'?9:k==='pixel'?46:k==='star'?34:70):wallOn?34:['dna','gear','page','feather'].includes(k)?18:32,m=new T.InstancedMesh(geo(k),GL[k]?mg:md,n);m.frustumCulled=false;m.i=i;const list=[];for(let j=0;j<n;j++){const s=a0+14+(j+.5+(r()-.5)*.8)*(SL-28)/n,o={s,a:wallOn||walk?(r()<.5?-1:1)*(walk?.95+r()*1.9:1.2+r()*1.9):r()*2*PI,h:0,k:GL[k]?.8+r()*.8:.75+r()*.6,y:walk?(r()<.5?0:PI):k==='fibre'||k==='wire'||k==='beam'||k==='pixel'?(r()-.5)*.1:r()*6.28,f:!wallOn&&!walk,p:r()*9,w:walk?1.5+r()*2.5:0};if(o.f){const d=rad(s);o.h=d*(.45+r()*.5);if(cos(o.a)>.2&&o.h<5)o.a+=PI;if(k==='ring'){o.h=d;o.a=0;o.k=.9+r()*.9}}list.push(o)}
  const mv=walk||!wallOn;const q3={m,list,mv,k};list.forEach((o,j)=>place2(q3,o,j,0));grp.add(m);movers.push(q3);own.push(m)};put(L[5],1);put(L[6],0)}
const RM=new T.Matrix4(),EU=new T.Euler();
function place2(g,o,j,t){wall(o.s,o.a,o.f?o.h+sin(t*.8+o.p)*.5:-.05);if(g.k==='ring')EU.set(0,0,t);else if(o.f)EU.set(t*.5+o.p,t*.37+o.p,0);else EU.set(0,o.y,0);RM.makeRotationFromEuler(EU);MM.multiply(RM);MM.scale(SS.setScalar(o.k));g.m.setMatrixAt(j,MM)}
function build(k){mats();seed=1+floor(random()*9e5);W_=WORLDS[k];LY=W_[1];LEN2=LY.length*SL;path(LEN2+160);if(!sc){sc=new T.Scene();lamp=new T.PointLight('#fff2dc',1.05,120,1.2);rim=new T.PointLight('#ffffff',.3,60,1.4);sc.add(lamp,rim,new T.HemisphereLight('#ffffff','#8a7a72',.42));shad=new T.Mesh(new T.CircleGeometry(1.5,24).rotateX(-PI/2),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.34,depthWrite:false}))}sc.environment=scene.environment;sc.background=C(LY[0][3]);grp=new T.Group();sc.add(grp);discs=[];movers=[];
 LY.forEach((L,i)=>{tube(i,L);scatter(L,i);if(i)discs.push(disc(i*SL,gate(L,i,LY.length)))});
 const z=tx(g=>{if(photo)g.drawImage(photo,0,0,512,512);else g.drawImage(gate([name||W_[0],'',LY[0][2],LY[0][3]],0,LY.length).image,0,0)});discs.unshift(disc(62,z));discs.push(disc(LEN2-3,gate(['Finish','','#ffc62e','#c8741c'],9,5)));
 cn=[];const r=rng(seed+5);for(let s=90;s<LEN2-30;s+=46){const a=(r()-.5)*1.7,d=(r()-.5)*.24;for(let j=0;j<6;j++)cn.push({s:s+j*3.2,a:a+j*d,g:0})}coinI=new T.InstancedMesh(A.coin(),coinM.material,cn.length);coinI.frustumCulled=false;grp.add(coinI);own.push(coinI)}
function start2(k,nm,pic){job++;tapN=0;photo=pic||null;name=nm||'';audio();N.stop();build(k);N.k=k;q={s:6,a:0,w:0,v:0,ca:0,cd:2.4,st:0,c:0,t:0,bo:0};cars=[];let j=0;for(let i=0;i<6&&cars.length<3;i++)if(i!==store.col)cars.push({m:KM[i],s:9+cars.length*4.5,a:(cars.length-1)*.55,v:0,b:25.2+cars.length*.9,p:j++*2.1,x:{v:0,u:0,uv:0,st:0,s:0,air:0,boost:0,shield:0,safe:0,dr:0}});
 P.boost=0;P.shield=0;P.air=0;P.nit=.6;P.safe=0;P.trick=null;sc.add(P.m,sparks,shad);for(const o of cars){sc.add(o.m);o.m.visible=true}P.m.visible=true;if(!card){card=document.createElement('div');card.id='fact';card.innerHTML='<b></b><p></p>';$('hud').append(card)}N.on=1;mode='inside';cl=-1;lastS=0;inp.n=inp.b=inp.x=0;$('ex').hidden=true;$('menu').hidden=$('end').hidden=true;$('hud').hidden=false;document.body.classList.add('ins');for(const e of tags)e.hidden=true;$('lock').hidden=true;for(const b of bub)b.e.hidden=true;$('inc').hidden=true;cash=0;tell(-1);msg('Ready?',name||W_[0]);useTilt()}
const tell=i=>{cl=i;const L=i<0?null:LY[i];card.hidden=!L;if(L){card.firstChild.textContent=(i+1)+'/'+LY.length+'  '+L[0];card.lastChild.textContent=L[1];card.classList.remove('go');void card.offsetWidth;card.classList.add('go')}};
N.stop=()=>{if(!N.on)return;N.on=0;document.body.classList.remove('ins');card.hidden=true;for(const m of KM){scene.add(m);m.rotation.order='YXZ';m.visible=m===P.m}scene.add(sparks);sc.remove(grp);for(const o of own)o.dispose&&o.dispose();own=[];grp=null;movers=[];discs=[];if(eg&&AC)eg.gain.setTargetAtTime(0,AC.currentTime,.05);snap=1};
const car=(m,o,x,s,a,w,dt)=>{wall(s,a,.14);m.quaternion.setFromRotationMatrix(MM);m.position.copy(SS);m.rotateY(-clamp(w*rad(s)/max(12,o.v),-.5,.5)*.9);m.rotateZ(-x.st*.1);for(const k of m.ax)k.rotation.x-=o.v*dt/k.r;m.fl.visible=x.boost>0;if(m.fl.visible)m.fl.scale.set(1,1,.85+random()*.35);m.sh.visible=false};
const wrap=a=>a-2*PI*Math.round(a/(2*PI));
N.frame=(dt,t)=>{U.t.value=t%1000;touchStep();const o=q,go=o.cd<=0;if(!go){const b=Math.ceil(o.cd);o.cd-=dt;const n=Math.ceil(o.cd);if(n!==b&&n>0)beep(440);if(o.cd<=0){beep(880,.35);msg('Go!','Drive in')}}
 const st=clamp(inp.r-inp.l+inp.x+inp.t,-1,1);o.st=mix(o.st,st,min(1,dt*9));const end=o.s>LEN2;
 if(go){o.t+=dt;const bo=inp.n&&P.nit>(o.bo?.01:.07)&&!end;if(bo&&!o.bo)boostS();o.bo=bo?1:0;P.nit=clamp(P.nit+(bo?-.3:.055)*dt,0,1);const V2=end?10:inp.b?13:bo?40:28;o.v+=(V2-o.v)*min(1,dt*(bo?2:1.3));o.w+=(o.st*2.15-o.w)*min(1,dt*6);o.w-=sin(o.a)*dt*(abs(o.st)>.5?1.2:3.4);o.a+=o.w*dt;o.s+=o.v*dt}
 P.v=o.v;P.st=o.st;P.boost=o.bo?1:0;P.s=o.s;P.uv=o.w*6;car(P.m,o,P,o.s,o.a,o.w,dt);P.m.live(P,dt,0);wall(o.s,o.a,.1);shad.quaternion.setFromRotationMatrix(MM);shad.position.copy(SS);
 let pl=1;for(const c of cars){if(go){const d=c.s-o.s,e=c.b+(d>26?-5:d<-14?5:0)+sin(t*.5+c.p)*1.6;c.v+=(e-c.v)*min(1,dt*1.2);c.s+=c.v*dt;const a=sin(t*.55+c.p)*1.15+c.p*.25-.5;c.w=clamp((a-c.a)*2,-1.5,1.5);if(abs(c.s-o.s)<4&&abs(wrap(c.a-o.a))<.34){c.w+=Math.sign(wrap(c.a-o.a)||1)*2}c.a+=c.w*dt}else c.w=0;c.m.visible=c.s>o.s-24&&c.s<o.s+150&&c.s<LEN2+120;c.x.v=c.v;c.x.s=c.s;c.x.st=c.w*.4;if(c.m.visible){car(c.m,c,c.x,c.s,c.a,c.w,dt);c.m.live(c.x,dt,.1+abs(c.s-o.s-8))}if(c.s>o.s)pl++}o.pl=end?o.pl:pl;
 for(const d of discs)if(d.t<0){if(o.s+2>d.s){d.t=0;whoosh();at(d.s);burst(O.x,O.y,O.z,LITE?60:130,16,1,C('#ffffff'),C('#ffc62e'));P.shake=.3}}else if(d.o.visible)shatter(d,dt);
 const i=o.s<62?-1:min(LY.length-1,floor((o.s+2)/SL));if(i!==cl&&!end)tell(i);
 for(const m of grp.children)if(m.i!==undefined)m.visible=(m.i+1)*SL>o.s-30&&m.i*SL<o.s+230;
 for(const g of movers){if(!g.mv||!g.m.visible)continue;g.list.forEach((e,j)=>{if(e.w)e.s+=(e.y?-1:1)*e.w*dt*.6;if(e.w&&(e.s<g.m.i*SL+8||e.s>g.m.i*SL+SL-8))e.y=e.y?0:PI;if(e.s>o.s-12&&e.s<o.s+130)place2(g,e,j,t)});g.m.instanceMatrix.needsUpdate=true}
 cn.forEach((c,j)=>{const see=!c.g&&c.s>o.s-8&&c.s<o.s+130;if(!c.g&&abs(c.s-o.s)<2.2&&abs(wrap(c.a-o.a))*rad(c.s)<2.3){c.g=1;cash++;P.nit=min(1,P.nit+.03);coinS()}if(see){wall(c.s,c.a,1.1);RM.makeRotationY(t*3+j);MM.multiply(RM);MM.scale(SS.setScalar(1.15))}else MM.makeScale(0,0,0);coinI.setMatrixAt(j,MM)});coinI.instanceMatrix.needsUpdate=true;
 // camera sits behind the car and rolls with it round the tunnel
 o.ca+=(o.a-o.ca)*min(1,dt*5);const sh=P.shake=max(0,(P.shake||0)-dt*1.5);wall(max(.5,o.s-7.4),o.ca,3.5+sh*sin(t*60)*.3);cam.position.copy(SS);const up=Z.clone();wall(o.s+13,o.ca*.96+o.a*.04,2.1);cam.up.copy(up);cam.lookAt(SS);cam.up.set(0,1,0);fov=mix(fov,(o.bo?84:72),min(1,dt*4));if(abs(cam.fov-fov)>.05){cam.fov=fov;cam.updateProjectionMatrix()}
 wall(o.s+15,o.a*.5,6);lamp.position.copy(SS);wall(max(0,o.s-3),o.a,4.5);rim.position.copy(SS);stepSparks(dt,R.domElement.height*.5/Math.tan(cam.fov*PI/360));
 const L=LY[clamp(i,0,LY.length-1)];sc.background.lerp(C(L[3]),min(1,dt*2));
 if((hudT+=dt)>.08){hudT=0;$('nr').setAttribute('stroke-dasharray',Math.round(P.nit*100)+' 200');$('cn').textContent=cash;$('spd').textContent=Math.round(o.v*3.6);$('ndl').style.transform=`rotate(${DA(o.v*3.6)}deg)`;$('time').textContent=ORD[o.pl]||''}
 if(eg&&AC){eg.gain.setTargetAtTime(go?.09+o.v*.0016:.05,AC.currentTime,.08);const f=42+o.v*2.7+(o.bo?16:0);eo.forEach(k=>k.frequency.setTargetAtTime(f*k.k,AC.currentTime,.05));eo.f.frequency.setTargetAtTime(300+o.v*22,AC.currentTime,.08);music()}
 post.render(sc,cam);if(o.s>LEN2+75){const r=o.pl,c=cash;N.stop();menu();N.report(r,c)}};
Object.defineProperty(N,'q',{get:()=>q});

// ---------- the page: snap, pick, read
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},bt=(x,f,c='')=>{const b=el('button',c,x);b.onclick=f;return b};
let fin=null,eyes=null,busy=0,shot=null,gs=null,pick2=null;
const load=u=>new Promise((y,n)=>{const s=document.createElement('script');s.src=u;s.onload=y;s.onerror=()=>n(Error('no '+u));document.head.append(s)});
// the recogniser: 4 MB, fetched once, then it works on the phone itself
const wake2=()=>eyes||(eyes=(async()=>{for(const f of['tf-core.min.js','tf-converter.min.js','tf-backend-wasm.min.js','names.js'])await load('eyes/'+f);window.EYES_=EYES;tf.wasm.setWasmPaths(new URL('eyes/',location.href).href);await tf.setBackend('wasm');await tf.ready();return tf.loadGraphModel(new URL('eyes/eyes.json',location.href).href)})().catch(e=>{eyes=null;throw e}));
async function look2(c){const m=await wake2(),k=document.createElement('canvas');k.width=k.height=224;const g=k.getContext('2d'),sum=new Float32Array(1000);for(const z of[0,.14]){g.drawImage(c,512*z/2*1,512*z/2,512*(1-z),512*(1-z),0,0,224,224);const d=g.getImageData(0,0,224,224).data,a=new Float32Array(150528);for(let i=0,j=0;i<d.length;i++)if(i%4<3)a[j++]=d[i]/255;const x=tf.tensor(a,[1,224,224,3]),y=m.predict(x),v=(await y.data()).slice(1);x.dispose();y.dispose();let mx=-1e9;for(const n of v)if(n>mx)mx=n;let S=0;for(let i=0;i<1000;i++)S+=v[i]=Math.exp(v[i]-mx);for(let i=0;i<1000;i++)sum[i]+=v[i]/S/2}
 let cat=0;for(let i=281;i<286;i++){cat+=sum[i];sum[i]=0}const l=[...sum].map((p,i)=>({p,n:EYES[i],k:catOf(i)}));l.push({p:cat,n:'cat',k:'mammal'});l.sort((a,b)=>b.p-a.p);const o=l.slice(0,3);if(o[0].p<.5)o[2]={p:0,n:'person',k:'person'};return o}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
let job=0;async function snapped(f){if(!f)return;const j=++job;busy=1;gs=pick2=null;shot=null;home();try{const u=URL.createObjectURL(f),i=new Image();await new Promise((y,n)=>{i.onload=y;i.onerror=()=>n(Error('picture'));i.src=u});if(j!==job)return;const w=i.naturalWidth,h=i.naturalHeight,z=min(w,h),c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(i,(w-z)/2,(h-z)/2,z,z,0,0,512,512);URL.revokeObjectURL(u);shot=c;home();let g;try{g=await look2(c)}catch(e){console.warn(e);g=[];note='The recogniser did not load. Type what it is instead.'}if(j!==job)return;gs=g;if(gs.length&&gs[0].p>.12)pick2={n:cap(gs[0].n),k:gs[0].k}}catch(e){if(j!==job)return;shot=null;note='That picture would not open. Try another one.'}busy=0;home()}
let note='';
function home(){const b=$('xb');b.textContent='';b.append(bt('Close',()=>{job++;$('ex').hidden=true;note=''},'fx'));b.append(el('h2','','Explore inside'));if(note){b.append(el('p','fn',note));note=''}
 if(!shot){b.append(el('p','fn',busy?'Opening your picture':'Snap anything near you. The game works out what it is, then you race through its insides.'));const l=el('label','race sm snp',busy?'One moment':'Snap a photo');const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>snapped(i.files[0]);l.append(i);b.append(l);b.append(el('p','fn','Or pick a world'));const g=el('div','rw');for(const k of READY)g.append(bt(WORLDS[k][0],()=>start2(k,WORLDS[k][0])));b.append(g);b.append(el('p','fs','Your photo stays on your phone. It is never uploaded.'));return}
 const r=el('div','sr'),c=el('canvas');c.width=c.height=256;c.getContext('2d').drawImage(shot,0,0,256,256);r.append(c);const d=el('div','sd');r.append(d);b.append(r);
 if(busy){d.append(el('p','fn big','Looking at your photo'));d.append(el('p','fs','The first time takes a little longer while the recogniser downloads (about 5 MB).'));return}
 d.append(el('p','fn big',pick2?pick2.n:'What is this?'));if(gs&&gs.length){const g=el('div','gs');for(const x of gs){const q=bt(cap(x.n),()=>{pick2={n:cap(x.n),k:x.k};home()});q.setAttribute('aria-pressed',!!pick2&&pick2.n===cap(x.n));g.append(q)}d.append(g)}
 const f=el('form','wf'),t=el('input');t.type='text';t.maxLength=24;t.placeholder='Wrong? Type what it is';t.setAttribute('aria-label','Type what it is');const s=el('button','','OK');f.append(t,s);f.onsubmit=e=>{e.preventDefault();const w=t.value.trim();if(!w)return;t.blur();const k=wordCat(w);pick2={n:cap(w),k:k||'?'};home()};d.append(f);
 if(pick2&&pick2.k==='?'){b.append(el('p','fn','What kind of thing is '+pick2.n+'?'));const g=el('div','rw');for(const k in WORLDS)if(k!=='nest')g.append(bt(WORLDS[k][0],()=>{pick2.k=k;home()}));b.append(g)}else if(pick2)b.append(bt('Drive inside',()=>start2(pick2.k,pick2.n,shot),'race sm'));
 b.append(bt('Snap something else',()=>{job++;busy=0;shot=gs=pick2=null;home()},'sec'))}
// the in depth breakdown after the drive
N.report=(r,c)=>{const b=$('xb');b.textContent='';$('ex').hidden=false;$('ex').scrollTop=0;const pc=photo,nm=name,k=N.k;b.append(bt('Close',()=>{$('ex').hidden=true},'fx'),el('h2','',nm||W_[0]),el('p','fn',`You finished ${ORD[r]} with ${c} coins. Here is what you drove through.`));if(pc){const c2=el('canvas','pc');c2.width=c2.height=256;c2.getContext('2d').drawImage(pc,0,0,256,256);b.append(c2)}
 const w=el('div','wk');w.hidden=true;b.append(w);const l=el('ol','ly');LY.forEach(L=>{const i=el('li');i.style.setProperty('--a',L[2]);i.style.setProperty('--b',L[3]);i.append(el('b','',L[0]),el('span','',L[1]));l.append(i)});b.append(l);b.append(bt('Drive it again',()=>start2(k,nm,pc),'race sm'),bt('Snap something else',()=>{job++;busy=0;shot=gs=pick2=null;home()},'sec'));
 if(pc&&nm)wiki(nm).then(t=>{if(!t||!w.isConnected)return;w.hidden=false;w.append(el('b','','More about it'),el('p','',t[0]));const a=el('a','','Read more on Wikipedia');a.href=t[1];a.target='_blank';a.rel='noopener';w.append(a)})};
// only the word is sent, never the picture
async function wiki(n){try{const a=new AbortController();setTimeout(()=>a.abort(),6000);const j=await(await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(n.trim().replace(/ /g,'_')),{signal:a.signal})).json();if(j.type!=='standard'||!j.extract)return null;return[String(j.extract).slice(0,700),'https://en.wikipedia.org/wiki/'+encodeURIComponent(n.trim().replace(/ /g,'_'))]}catch(e){return null}}
N.open=()=>{job++;shot=gs=pick2=null;busy=0;note='';$('ex').hidden=false;home()};N.start=start2;N.snapped=snapped;N.wordCat=wordCat;N.see=look2;N.pick=()=>({gs,pick2,busy});
$('inside').onclick=N.open;return N})();
