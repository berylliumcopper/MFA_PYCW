globalThis.BOOK[2]={title:'lock and key',blocks:[
 ['p',`in first chapter . player move by line from startpoint to endpoint
but me want more difficult stage
in some game . lock prevent player enter gate
player first move to other place for take key
player second move backward for picklock gate
if line in this game also have lock . player how move`],
 ['p',`example
@[{0--2--3--6,3--4--w}]
in this stage . player can win
now give lock to 3 line
@[{0--2-L(0)-3--6,3-L(1)-4-L(2)-w}]
write lock and number between 2 dot
lock and this number join
for write lock 7 and dot 1 . click empty word between 7 and 1
each number mean 1 type de lock
player cannot move by line with lock
player can picklock lock by key with same number
after picklock . line be without lock
player can picklock lock 0 by key 0
player cannot picklock lock 1 by key 0
you also cannot picklock other person de gate by you de key`],
 ['p',`while player be on dot . player can take key on this dot
so plural me must write which key be on which dot
@<0~{K(1)},2~{K(0),K(3)},w~{K(5)}>
key 1 be on startpoint
key 0 and key 3 be on 2
key 5 be on endpoint
each other dot have 0 item
in this game . plural me write item func for this`],
 ['def','item func',`item func on each dot be this dot de item de group
in this example . item func on 2 be key 0 and key 3 de group
in each group . item de amount be limited
1 group can have 2 or more same item
with item de dot de amount be limited
if you no write dot in item func then this dot have 0 item`],
 ['def','sequence',`sequence have 1 or more dot
dot de amount be limited . you can again write same dot
each near de pair dot in sequence join by 1 line
each line have 0 or 1 lock
lock de number and key de number be 0 or positive integer
if you write dot and lock from right to left then sequence unchange
@2-L(1)-3--4
@4--3-L(1)-2`],
 ['def','stage',`stage now have 2 part
first part be sequence de group . second part be item func
sequence de amount be limited
stage can have 2 or more same sequence
if you swap 2 sequence in group then stage unchange`],
 ['p',`in this stage
@[{0--1-L(0)-2--w},<1~{K(0)}>]
player move from startpoint to 1 . take key 0
picklock lock 0 by key 0
move from 1 to 2 . move from 2 to endpoint
player win`],
 ['graph','key'],
 ['p',`in other stage
@[{0--1--2--3-L(0)-w,2--4-L(1)-5},<3~{K(1)},5~{K(0)}>]
player move from startpoint to 3 . take key 1
move backward to 2 . move from 2 to 4
picklock lock 1 by key 1 . move to 5 . take key 0
move from 5 to 4 . from 4 to 2 . from 2 to 3
picklock lock 0 by key 0 . move to endpoint
but in this stage
@[{0--1-L(0)-2--w},<1~{K(1)}>]
player cannot picklock lock 0 by key 1
so player cannot win
now again read first basic rule`],
 ['a1','',`in stage . if sequence de amount be 1
and this sequence be without lock
and first dot in this sequence be startpoint and last dot be endpoint
then player can win in this stage
if first dot be endpoint and last dot be startpoint then this sequence also fit rule
each item func fit this rule`],
 ['def','write item func',`if dot have key
first write each key and key de number
second click on . third click this dot
example . key 1 be on startpoint
@<0~{K(1)}>
if other dot also have key . then start new wordline
click first key in question for copy item func
@<0~{K(1)},2~{K(2),K(2)},w~{K(5)}>
2 same key be on 2
if each dot have 0 item then you can write basic rule 1 without item func
item func alone benot prove ness de sentence`],
 ['def','write basic rule 1',`first write sequence . second write item func
@axiom1(0--2--w,<0~{K(1)},2~{K(2),K(3)},w~{K(5)}>)
@beatable([{0--2--w},<0~{K(1)},2~{K(2),K(3)},w~{K(5)}>])
if you no write item func then each dot have 0 item
@axiom1(0--2--w)
@beatable([{0--2--w}])`],
 ['q',1],
 ['def','computer sentence',`for write 1 computer sentence
first choose basic rule or rule
second see this rule de part
write each part by this part de write method
part can be number . dot . sequence . item func . stage or sentence
if you see plural empty square . then click 1 empty square for choose position
you choose de empty square de outline be bright
click empty word for write empty
click new wordline for start new wordline
in some rule . last part have dark color
you can write computer sentence without this part
if you no write this part then game write this for you
if last part and last2 part be dark
then you can write computer sentence without last part or without pair part
you cannot write last part without last2 part`],
 ['p',`see 3 rule in first chapter
in this 3 rule . item func unchange`],
 ['r11','give sequence',`first write wordline de number . second write new sequence
if player can win in this wordline de stage
then player can win after give new sequence to this stage
new sequence be first sequence
if you give 1 more same part to group then group de amount enlarge by 1
1 . 1 . 4 and 6 de group and 2 . 4 . 7 and 7 de group join
result be 1 . 1 . 2 . 4 . 4 . 6 . 7 and 7 de group`],
 ['r12','erase sequence',`first write wordline de number . second write 2 sequence de number
choose 2 sequence by this pair number
click sequence for write this sequence de number
pair number must be different . pair sequence can be same
if player can win in this wordline de stage
and first sequence be part in second sequence
then player can win after erase first sequence
you can read second sequence from left to right or from right to left
for find this part . you can ignore 0 or more dot on left and on right in second sequence
you cannot ignore dot between first dot and last dot in this part
each line in this part and same position de line in first sequence
must have same lock or be without lock
if you erase 1 from 1 . 1 . 2 and 4 de group then result be 1 . 2 and 4 de group`],
 ['r13','sequence split',`write wordline de number . sequence de number . line de number
choose line from left to right in this sequence . first line have number 1
you cannot choose last line
click this line de right dot for write line de number
sequence split into 2 sequence
first sequence de last dot and second sequence de first dot be this line de right dot
pair new sequence share this dot and replace early sequence
each line de lock unchange
if player can win in early stage then player can win in new stage`],
 ['p',`player use key by how
if player can move from startpoint to key without picklock
then player can take key and picklock lock with same number
so give this lock to other line no prevent player win`],
 ['r21','key and lock',`choose player can win de wordline
first write wordline de number . dot . lock de number
second write 2 sequence de number and 1 line de number
pair sequence de number must be different
first sequence must be without lock
first dot and last dot in first sequence be startpoint and you choose de dot
you also can read first sequence from right to left
you choose de dot must have key with same number
choose line in second sequence from left to right
this line must be without lock
if you give this lock to this line then player can win in new stage
example . 4 th wordline
@beatable([{0--1,0--6,1--2--3--w},<6~{K(5)}>])
@rule2.1(4,6,5,2,3,2)
@beatable([{0--1,0--6,1--2-L(5)-3--w},<6~{K(5)}>])`],
 ['q',2],['q',3],
 ['hint','',`next riddle be difficult
you can first read next message
win 6 riddle in this chapter unlock next chapter`],
 ['q',4],
 ['p',`after picklock . player can again use same key
but in some game . key and lock disappear after picklock
in this game . plural me write single key for this type de key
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
if player have 1 single key then player cannot win
if player have 2 single key then player can win`],
 ['p',`if 2 dot join by sequence without lock
then player can move from first dot to second dot
and player can move from second dot to first dot
so player can take single key on first dot or on second dot`],
 ['r22','transfer single key',`write wordline de number . first dot . second dot . key de number . sequence de number
if player can win in this wordline de stage
and you choose de sequence be without lock
and this sequence be from first dot to second dot
and first dot have single key with this number
then transfer 1 single key with this number from first dot to second dot
player can win in new stage
you also can read sequence from right to left
example . 5 th wordline
@beatable([{0--2,4-L(6)-w,2--3--4},<4~{K*(6)}>])
@rule2.2(5,4,2,6,3)
@beatable([{0--2,4-L(6)-w,2--3--4},<2~{K*(6)}>])`],
 ['p',`if player can move from startpoint to dot without picklock
and other sequence have 1 line from this dot without lock
then give single key to this dot and give lock with same number to this line
player first take single key on this dot
player second picklock this lock by this single key
this single key and this lock disappear
player third move backward to startpoint
player now can move by early stage de line and use early stage de key
if player can win in early stage then player can win in new stage`],
 ['r23','single key and lock',`first write wordline de number . dot . lock de number
second write 2 sequence de number
pair sequence de number must be different
you also can read first sequence from right to left
if player can win in this wordline de stage
and first sequence be without lock
and first dot and last dot in first sequence be startpoint and you choose de dot
and second sequence have 1 line and 0 lock
and you choose de dot be in second sequence
then give 1 single key to this dot and give lock with same number to second sequence de line
player can win in new stage
example . 8 th wordline
@beatable([{1--2,4--w,0--3--4},<4~{K*(2)}>])
@rule2.3(8,4,5,3,2)
@beatable([{1--2,4-L(5)-w,0--3--4},<4~{K*(2),K*(5)}>])`],
 ['q',5],['q',6],['q',7],['q',8,'choose 1 stage and prove player can win']
]};
