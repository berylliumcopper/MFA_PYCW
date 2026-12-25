globalThis.BOOK[2]={title:'lock and key',blocks:[
 ['p',`in first chapter . if 1 line connect 2 dot
then player can move from first dot to second dot
in some game . player must take key for picklock
now we give lock to line and give key to dot
player move from startpoint to endpoint by how`],
 ['p',`example
@[{0--2--3--6,3--4--w}]
in this stage . player can win
now give lock to 3 line
@[{0--2-L(0)-3--6,3-L(1)-4-L(2)-w}]
in sequence . write lock and lock de number between 2 dot
lock word de right number be lock de number
for write lock 7 and dot 1 . click empty word between 7 and 1
lock de number mean lock de type
if line have lock then player cannot move by this line
if key and lock have same number then player can picklock this lock by this key
if pair number be different then player cannot picklock this lock by this key
after picklock . this line be without lock
player can picklock lock 0 by key 0
but player cannot picklock lock 1 by key 0
example . you de home de gate and neighbour de gate have different type de lock
you can picklock you de home de gate by you de key
but you cannot picklock neighbour de gate by this key`],
 ['p',`if player be on dot with key then player can take this key
which key be on which dot
you write this by how
@<0~{K(1)},2~{K(0),K(3)},w~{K(5)}>
key 1 be on startpoint
key 0 and key 3 be on 2
key 5 be on endpoint
each other dot have 0 item
in this game . this be item func`],
 ['def','item func',`item func on each dot be this dot de item de group
in this example . item func on 2 be key 0 and key 3 de group
in each item de group . item de amount be limited
1 group can have 2 or more same item
in all dot de group . with item de dot de amount be limited
if dot have 0 item then this dot de item de group be empty group
if you no write dot in item func then this dot have 0 item`],
 ['def','sequence',`sequence have 1 or more dot
dot de amount be limited . you can again write same dot
each near de pair dot in sequence join by 1 line
each line have 0 or 1 lock
lock de number and key de number be 0 or positive integer
if you write dot and lock from right to left then sequence unchange
@2-L(1)-3--4
@4--3-L(1)-2`],
 ['def','stage',`stage be 2 object de pair
first object be sequence de group . second object be item func
sequence de amount be limited
stage can have 2 or more same sequence
if you swap 2 sequence in group then stage unchange`],
 ['p',`in this stage
@[{0--1-L(0)-2--w},<1~{K(0)}>]
player first move from startpoint to 1 . take key 0
player second picklock lock 0 by key 0
player third move from 1 to 2 . from 2 to endpoint
so player win`],
 ['graph','key'],
 ['p',`in other stage
@[{0--1--2--3-L(0)-w,2--4-L(1)-5},<3~{K(1)},5~{K(0)}>]
player move from startpoint to 3 . take key 1
player move from 3 to 2 . from 2 to 4
player picklock lock 1 by key 1 . move to 5 . take key 0
player move from 5 to 4 . from 4 to 2 . from 2 to 3
player picklock lock 0 by key 0 . move to endpoint
but in this stage
@[{0--1-L(0)-2--w},<1~{K(1)}>]
player cannot picklock lock 0 by key 1
so player cannot win
now we must modify first basic rule`],
 ['a1','',`in stage . if sequence de amount be 1
and this sequence be without lock
and this sequence be from startpoint to endpoint
then player can win in this stage
from endpoint to startpoint de sequence without lock also fit this rule
each item func fit this rule`],
 ['def','write item func',`if dot have 1 or more key
then first write each key with this key de number
second click on . third click this dot
example . click key . click 1 . click on . click startpoint
@<0~{K(1)}>
if other dot also have key then start new wordline
@<0~{K(1)},2~{K(2),K(2)},w~{K(5)}>
in this example . 2 same key be on 2
click key . click 2 . click key . click 2 . click on . click 2
in riddle . click first key for copy item func
if each dot have 0 item then you can write basic rule 1 without item func
item func benot sentence
you cannot write 1 wordline in prove ness by single item func`],
 ['def','write basic rule 1',`click basic rule 1
first write sequence . second write item func
@axiom1(0--2--w,<0~{K(1)},2~{K(2),K(3)},w~{K(5)}>)
@beatable([{0--2--w},<0~{K(1)},2~{K(2),K(3)},w~{K(5)}>])
if you no write item func then each dot have 0 item
@axiom1(0--2--w)
@beatable([{0--2--w}])`],
 ['q',1],
 ['def','computer sentence',`for write 1 computer sentence
first choose basic rule or rule
second write each part in this rule
part can be number . dot . sequence . item func . stage or sentence
click empty square for write in this square
if you choose 1 square . then this square de outline be bright
click empty word for write empty
click new wordline for start new wordline
in some rule . last part de word be dark
you can write computer sentence without this part
if you no write this part then game write this part for you
in basic rule 1 . this part be item func
if last part and last2 part be dark
then you can write computer sentence without last part or without pair part
you cannot write last part without last2 part`],
 ['p',`again read first chapter de 3 rule
in each rule . item func unchange`],
 ['r11','give sequence',`first write wordline de number . second write new sequence
if player can win in this wordline de stage
then player can win after give new sequence to this stage
new sequence be first sequence
if you give 1 sequence to group then group de amount enlarge by 1
in sequence de group . 2 same sequence also be 2 part
if first group be 1 . 1 . 4 and 6
second group be 2 . 4 . 7 and 7
then pair group join into 1 . 1 . 2 . 4 . 4 . 6 . 7 and 7 de group`],
 ['r12','erase sequence',`first write wordline de number . second write 2 sequence de number
in this wordline . first sequence de number be 1
click 2 sequence for write this pair number
pair number must be different . pair sequence can be same
if player can win in this wordline de stage
and first sequence be second sequence de part
then player can win after erase first sequence
for find this part . read second sequence from left to right or from right to left
you must read each dot and each lock between this part de first dot and last dot
in same position . pair line must be without lock or have lock with same number
1 dot also can be this part
if you erase 1 from 1 . 1 . 2 and 4 de group then result be 1 . 2 and 4 de group`],
 ['r13','sequence split',`write wordline de number . sequence de number . line de number
in this sequence . choose line from left to right
first line de number be 1
you cannot choose last line
click this line de right dot for write line de number
sequence split into 2 sequence
first new sequence de last dot be this line de right dot
second new sequence de first dot also be this dot
pair new sequence share this dot and replace early sequence
each line de lock unchange
if player can win in early stage then player can win in new stage`],
 ['p',`player use key by how
if player can move from startpoint to dot with key by sequence without lock
then player can take this key and move from this dot to startpoint
now player can picklock each lock with same number
so give this type de lock to other sequence no prevent player win`],
 ['r21','key and lock',`choose 1 wordline with player can win de sentence
first write wordline de number . dot . lock de number
second write 2 sequence de number and 1 line de number
pair sequence de number must be different
first sequence must be without lock
first sequence must be from startpoint to you choose de dot
you can read this sequence from left to right or from right to left
you choose de dot must have key with same number
choose line in second sequence from left to right
this line must be without lock
if you give this lock to this line then player can win in new stage
item func unchange
example . 4 th wordline
@beatable([{0--1,0--6,1--2--3--w},<6~{K(5)}>])
@rule2.1(4,6,5,2,3,2)
@beatable([{0--1,0--6,1--2-L(5)-3--w},<6~{K(5)}>])`],
 ['q',2],['q',3],
 ['hint','',`4 th riddle be difficult
you can ignore this riddle and read nextword message
win 6 riddle in this chapter unlock next chapter`],
 ['q',4],
 ['p',`after picklock . player can again use same key
in this chapter . we give other type de key to stage
after picklock . this type de key and lock disappear
in this game . write single key for this type de key
@<2~{K*(0)}>
player can picklock 1 lock 0 by 1 single key 0
after picklock . this single key disappear
this line now be without lock`],
 ['p',`see third riddle in this chapter
@[{2--4,0--1--2-L(0)-3-L(0)-w},<4~{K(0)}>]
1 single key replace key
@[{2--4,0--1--2-L(0)-3-L(0)-w},<4~{K*(0)}>]
or 2 single key replace key
@[{2--4,0--1--2-L(0)-3-L(0)-w},<4~{K*(0),K*(0)}>]
player must picklock 2 lock
in first new stage . 1 single key be on 4
so player cannot win
in second new stage . 2 single key be on 4
so player can win`],
 ['p',`if 2 dot join by sequence without lock
then player can move from first dot to second dot
and player can move from second dot to first dot
if player can take single key on first dot
then after transfer this single key to second dot . player also can take this single key`],
 ['r22','transfer single key',`write wordline de number . first dot . second dot . key de number . sequence de number
if player can win in this wordline de stage
and you choose de sequence be without lock
and this sequence be from first dot to second dot
and first dot have single key with this number
then transfer 1 single key with this number from first dot to second dot
in new stage . each other dot de item de group unchange
player can win in new stage
you can read this sequence from left to right or from right to left
example . 5 th wordline
@beatable([{0--2,4-L(6)-w,2--3--4},<4~{K*(6)}>])
@rule2.2(5,4,2,6,3)
@beatable([{0--2,4-L(6)-w,2--3--4},<2~{K*(6)}>])`],
 ['p',`if first sequence be from startpoint to 1 dot and be without lock
and second sequence have 1 line without lock from this dot
then give 1 single key to this dot and give lock with same number to this line
in new stage . player first move from startpoint to this dot . take this single key
player second picklock this lock by this single key
this single key and this lock disappear
player third move from this dot to startpoint
now player can move by same line and use same key
if player can win in early stage then player can win in new stage`],
 ['r23','single key and lock',`first write wordline de number . dot . lock de number
second write 2 sequence de number
pair sequence de number must be different
you can read first sequence from left to right or from right to left
if player can win in this wordline de stage
and first sequence be without lock
and first sequence be from startpoint to you choose de dot
and second sequence have 1 line and 0 lock
and you choose de dot be in second sequence
then give 1 single key with this number to this dot
give lock with same number to second sequence de line
in new stage . each other dot de item de group unchange
player can win in new stage
example . 8 th wordline
@beatable([{1--2,4--w,0--3--4},<4~{K*(2)}>])
@rule2.3(8,4,5,3,2)
@beatable([{1--2,4-L(5)-w,0--3--4},<4~{K*(2),K*(5)}>])`],
 ['q',5],['q',6],['q',7],['q',8,'choose 1 stage and prove player can win']
]};
