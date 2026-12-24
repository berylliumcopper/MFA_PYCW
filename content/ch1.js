globalThis.BOOK??={};
globalThis.BOOK[1]={title:'prove you can win',blocks:[
 ['p',`mankind welcome terran
me thank you for play this logic game
me hope you take fun ness by prove`],
 ['hint','read this book',`if you want start play now . read infrablue . green and red square
in infrablue square . me explain word and write method
in green square . me write basic rule and rule
in red square . me write you must prove de sentence
in yellow square . me help you understand rule
you can ignore yellow square and sentence out square`],
 ['p',`in each stage . player move from startpoint to endpoint for win
this mean what
in geometry . line be connect 2 dot de shape
see next graph
this graph have 8 dot and 7 line
each dot have 1 symbol
different dot have different symbol
symbol be startpoint . positive integer or endpoint`],
 ['p',`on start time . player be on startpoint
if 1 line connect 2 dot
then player can move from first dot to second dot and from second dot to first dot
if 2 line join in picture but be without same dot in stage
then player cannot move from first line to second line on this position
in this graph . you whether can move from startpoint to endpoint`],
 ['graph','fork'],
 ['p',`player first move from startpoint to 2 . second move from 2 to 1
player third move from 1 to endpoint
player can win ifthen startpoint and endpoint join by 1 or more line
this be simple game`],
 ['p',`but me want you prove you can win
you prove by how
first question . you want prove which sentence
second question . you can prove which new sentence by early sentence
third question . you can prove which sentence without early sentence`],
 ['def','prove ness',`in this game . prove ness be sentence de sequence
you write first sentence by basic rule
you write next sentence by basic rule or by rule with early sentence
last sentence be you want prove de sentence
if you can write this sequence then you win`],
 ['p',`first type de sentence be player can win in stage
if each sentence have 1 graph . then you must draw more more graph
so plural me write stage by dot de sequence
for prev graph . you can write
@[{0--2--1--6--3,2--4,1--w,5--6}]
you also can write
@[{0--2--4,2--1--w,1--6--3,5--6}]
pair stage have same graph
but in this game . this be 2 different stage`],
 ['def','sequence',`sequence have 1 or more dot
dot de amount be limited
write dot from left to right
game write 1 empty word between 2 dot
8 be 1 number with 2 num
for write 8 . first click 7 . second click 1
for write 2 dot . 7 . 1
first click 7 . second click empty word . third click 1
you can again write same dot
each near de pair dot join by 1 line
in this game . if you write from right to left then sequence unchange
@0--2--1--6--3
@3--6--1--2--0`],
 ['def','stage',`stage be sequence de group
sequence de amount be limited
stage can have 2 or more same sequence
if you swap 2 sequence in group then stage unchange
group with 0 sequence also be stage
@[]`],
 ['p',`if stage have 1 sequence and this sequence be from startpoint to endpoint
then player can move from startpoint to endpoint by this sequence
so player can win
plural me write this by first basic rule`],
 ['a1','',`in stage . if sequence de amount be 1
and first dot in this sequence be startpoint and last dot be endpoint
then player can win in this stage
if first dot be endpoint and last dot be startpoint then this sequence also fit rule`],
 ['def','write basic rule 1',`click basic rule 1
click sequence . write dot from left to right
click answer for test you de answer
example
@axiom1(0--2--w)
game reply
@beatable([{0--2--w}])
you also can click sequence in question for copy this sequence
click erase for erase last word
click anti for backward do prev action`],
 ['p',`1 sentence can be part in other sentence
so 1 sentence can have more more word
me early want you choose each part in window
but while you write computer sentence . you can copy plural word by click 1 word
now you can write by 2 method
click word for write word . click part for copy this part`],
 ['hint','tutorial',`while you play . click tutorial for read rule
click write for learn write method
click red square for start prove`],
 ['q',1,'prove this sentence by basic rule 1'],
 ['p',`by 1 basic rule . you can prove less sentence
you can modify stage by how
me want player can win in new stage if player can win in early stage
if you give more line to stage . then player can move by same line`],
 ['r11','give sequence',`each sentence in prove ness have wordline de number
first wordline de number be 1
click wordline de number for choose this wordline
first write wordline de number . second write new sequence
if player can win in this wordline de stage
then player can win after give new sequence to this stage
new sequence be first sequence`],
 ['p',`in stage . first sequence be startpoint . 2 . 3
second sequence be 1 . startpoint . 2 . 3 . 5
first sequence be part in second sequence
so each line in first sequence also be in second sequence
erase first sequence no prevent player move`],
 ['r12','erase sequence',`first write wordline de number . second write 2 sequence de number
first sequence in wordline have number 1
choose 2 sequence by this pair number
click sequence for write this sequence de number
pair number must be different . pair sequence can be same
if player can win in this wordline de stage
and first sequence be part in second sequence
then player can win after erase first sequence
you can read second sequence from left to right or from right to left
for find this part . you can ignore 0 or more dot on left and on right in second sequence
you cannot ignore dot between first dot and last dot in this part`],
 ['p',`in startpoint . 1 . 2 . 3 . 4 de sequence
first part be startpoint . 1 . 2 . second part be 2 . 3 . 4
pair part share 1 dot
so player can move from startpoint to 2 by first part and from 2 to 4 by second part`],
 ['r13','sequence split',`write wordline de number . sequence de number . line de number
choose sequence by this number in wordline
choose line from left to right in this sequence . first line have number 1
line de number must be positive integer and lessthan line de amount
click this line de right dot for write line de number
sequence split into 2 sequence
first sequence de last dot and second sequence de first dot be this line de right dot
pair new sequence share this dot and replace early sequence
if player can win in early stage then player can win in new stage
@0--1--3--6--7
if line de number be 3 . then result be
@0--1--3--6
@6--7`],
 ['def','example',`if 6 th wordline be
@beatable([{0--2,2--4,5--w,1--2--4--5}])
you can write
@rule1.1(6,0--3)
@beatable([{0--3,0--2,2--4,5--w,1--2--4--5}])
or write
@rule1.2(6,2,4)
@beatable([{0--2,5--w,1--2--4--5}])
or write
@rule1.3(6,4,2)
@beatable([{0--2,2--4,5--w,1--2--4,4--5}])`],
 ['hint','graph and rule',`think player how move in graph
this help you understand rule
but while you prove . you can ignore graph
in green square . rule be for sequence
if startpoint and endpoint join by 1 or more line then you know player can win
but you must prove this by basic rule and rule`],
 ['q',2],['q',3],['q',4],
 ['p',`in some riddle . you no know whether you can prove
if you think you can prove . then try
otherwise continue read`],
 ['q',5]
]};
