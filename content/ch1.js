globalThis.BOOK??={};
globalThis.BOOK[1]={title:'prove you can win',blocks:[
 ['p',`in this logic game . you win riddle by write prove ness
in first chapter . you prove player can win`],
 ['hint','read this book',`if you want play now . first read infrablue . green and red square de sentence
in infrablue square . you learn word de mean ness and write method
in green square . you learn basic rule and rule
you must prove de sentence be in red square
if you solve 1 riddle then this riddle de square change color
in yellow square . sentence help you understand rule
out all square . sentence also help you understand rule
you can ignore this pair type de sentence`],
 ['p',`in this chapter . each stage have same rule
if player move from startpoint to endpoint then player win
in geometry . line be connect 2 dot de shape
in this game . dot and line join into graph
each dot have 1 symbol
different dot have different symbol
dot de symbol be startpoint . endpoint or positive integer`],
 ['p',`on start time . player be on startpoint
if 1 line connect 2 dot
then player can move from first dot to second dot and from second dot to first dot
if 2 line have 1 same dot . then player can change line on this dot
in picture . 2 line can join between 2 dot
but player cannot change line between 2 dot
next graph have 8 dot and 7 line
you whether can move from startpoint to endpoint in this graph`],
 ['graph','fork'],
 ['p',`player first move from startpoint to 2 . second move from 2 to 1
player third move from 1 to endpoint
player can win ifthen startpoint and endpoint join by 1 or more line
this be simple riddle`],
 ['p',`you know player can win
but you prove this by how
first question . you want prove which sentence
second question . you can prove which new sentence by early sentence
third question . you can prove which sentence without early sentence`],
 ['def','prove ness',`prove ness be sentence de sequence
in this chapter . you write first sentence by basic rule
basic rule be rule without early sentence
by other rule . you can write new sentence from early sentence
last sentence be you want prove de sentence
if you write this sequence then you win this riddle`],
 ['p',`first type de sentence be player can win in stage
if each sentence have 1 graph . then you must draw more more graph
in this game . you can write stage by dot de sequence
for this graph . you can write
@[{0--2--1--6--3,2--4,1--w,5--6}]
you also can write
@[{0--2--4,2--1--w,1--6--3,5--6}]
this pair stage have same graph
but this pair stage have different sequence
so in this game . first stage benot second stage`],
 ['def','sequence',`sequence have 1 or more dot
dot de amount be limited
in this chapter . dot be startpoint . endpoint or positive integer
write dot from left to right
game write 1 empty word between 2 dot
num be number de word
8 be 2 num
for write 8 . first click 7 . second click 1
for write 2 dot . 7 and 1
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
 ['p',`if stage have 1 sequence from startpoint to endpoint
then player can move by this sequence for win
nextword be first basic rule`],
 ['a1','',`in stage . if sequence de amount be 1
and this sequence be from startpoint to endpoint
then player can win in this stage
from endpoint to startpoint de sequence also fit this rule`],
 ['def','write basic rule 1',`click basic rule 1
click sequence . write each dot from left to right
click answer for use basic rule 1
example
@axiom1(0--2--w)
game reply
@beatable([{0--2--w}])
in riddle . you also can click sequence for copy this sequence
click erase for erase last word
click anti for backward do prev action`],
 ['p',`1 sentence can be other sentence de part
so 1 sentence can have more more word
if you write each word . you must click more more word
but you also can copy 1 sequence by click 1 word
while you write computer sentence
click word for write word . click part for copy this part`],
 ['hint','tutorial',`while you play . click tutorial for read rule
click write for learn write method
click red square for start prove`],
 ['q',1,'prove this sentence by basic rule 1'],
 ['p',`if stage have 2 sequence then this stage no fit basic rule 1
in this stage . you prove player can win by how
if you give 1 sequence to stage . then each early line also be in new stage
so player can move by same line`],
 ['r11','give sequence',`in prove ness . each wordline have 1 number
first wordline de number be 1
first click wordline de number . second write new sequence
if player can win in this wordline de stage
then player can win after give new sequence to this stage
new sequence be first sequence`],
 ['p',`in stage . first sequence be startpoint . 2 . 3
second sequence be 1 . startpoint . 2 . 3 . 5
first sequence be second sequence de part
so each line in first sequence also be in second sequence
erase first sequence no prevent player move`],
 ['r12','erase sequence',`first write wordline de number . second write 2 sequence de number
in this wordline . first sequence de number be 1
click 2 sequence for write this pair number
pair number must be different . pair sequence can be same
if player can win in this wordline de stage
and first sequence be second sequence de part
then player can win after erase first sequence
for find this part . read second sequence from left to right or from right to left
you must read each dot between this part de first dot and last dot
1 dot also can be this part`],
 ['p',`in startpoint . 1 . 2 . 3 . 4 de sequence
first part be startpoint . 1 . 2 . second part be 2 . 3 . 4
pair part share 1 dot
so player can move from startpoint to 2 by first part and from 2 to 4 by second part`],
 ['r13','sequence split',`write wordline de number . sequence de number . line de number
in this wordline . click sequence for write sequence de number
in this sequence . choose line from left to right
first line de number be 1
line de number must be positive integer and lessthan line de amount
click this line de right dot for write line de number
sequence split into 2 sequence
first new sequence de last dot be this line de right dot
second new sequence de first dot also be this dot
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
 ['hint','graph and rule',`if startpoint and endpoint join by 1 or more line then you know player can win
think player how move in graph . this help you understand rule
now again read rule in green square
in this chapter . each rule change sequence de group
you can prove by sequence without draw graph
while you prove . you must write each sentence by basic rule or rule
click tutorial for read rule . click write for learn write method`],
 ['q',2],['q',3],['q',4],
 ['p',`in some riddle . you no know whether you can prove this sentence
if you think you can prove this sentence then try
otherwise you can ignore this riddle
win 4 riddle in this chapter unlock next chapter`],
 ['q',5]
]};
