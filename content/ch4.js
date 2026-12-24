globalThis.BOOK[4] = {
  title: 'variable',
  blocks: [
    ['p', `in prev chapter . you know each dot
see this pair stage
@beatable([{0--2--4,2--3--6,3--7--w},<>])
@unbeatable([{0--2--4,3--7--w},<>])
in first stage . player can move from startpoint to 2 . from 2 to 3 . from 3 to 7 . from 7 to endpoint
in second stage . player cannot move from 2 to 3
before start prove . you know whether player can win
now me want give unknow de dot to stage`],
    ['p', `modify 2 dot in first stage
@beatable([{0--x(1)--4,2--3--6,x(2)--7--w},<>])
if variable 1 equal 2 and variable 2 equal 3 . then player can win
if variable 1 equal 4 and variable 2 equal 7 . then player cannot win
variable 1 and variable 2 be what
me no answer this question
try prove while you unknow this`],
    ['def', 'dot', `in math . constant be unchange de number
in this game . dot have 2 type
first type be constant . this mean startpoint . positive integer or endpoint
second type be variable . write variable and 1 positive integer
you can write x for variable 1 . y for variable 2 . z for variable 3 . w for variable 4
you can write x5 for variable 5 . x6 for variable 6 . x7 for variable 7
variable 1 . variable 2 and variable 6 be 3 different dot
in stage . variable 1 can equal 6
but while you write . variable 1 and 6 be different symbol
in game de rule . if symbol be different . then dot be different`],
    ['def', 'sequence', `in sequence . dot de amount be positive integer
in 2 different position . dot can be same
each near de pair dot in sequence join by 1 line
each line be without lock or with 1 lock
lock de number be 0 or positive integer
write dot and lock from last to first . sequence unchange
@0--x(1)-L(3)-x(1)--2
@2--x(1)-L(3)-x(1)--0`],
    ['def', 'item func', `all constant and all variable be all dot
in this game . item func on each dot be this dot de item de group
item func on variable 1 be variable 1 de item de group
in each item group . item de amount be limited
1 group can have 2 or more same item
with item de dot de amount be limited
on each other dot . item group have 0 item`],
    ['def', 'stage', `stage be 2 object de pair
first object be sequence group
in this group . sequence de amount be limited
this group can have 0 sequence
1 group can have 2 or more same sequence
second object be item func on all dot`],
    ['a2', 'sequence without variable', `early write 2 sequence . late write item func
if you no write item func . each dot have 0 item
if pair sequence be without variable and without same dot
and each sequence be without startpoint or without endpoint
then in stage with this pair sequence and this item func . player cannot win
item func can be with variable
@axiom2(0--1,2--w,<x(1)~{K(0)}>)
@unbeatable([{0--1,2--w},<x(1)~{K(0)}>])`],
    ['p', `you unknow variable . you whether can know more by 1 sentence
@beatable([{0--x(1)--4,x(2)--7--w},<>])
if player can win . then pair sequence share 1 or more dot
variable 1 equal 7 or variable 1 be endpoint
or variable 2 be startpoint or variable 2 equal 4
or variable 1 and variable 2 be same dot
before you know player can win . you unknow this`],
    ['p', `you also can think by other method
@in(x(1),{1,3})
@in(x(2),{2,4})
if this pair sentence be yes . then player can win
@beatable([{x(1)--x(2),0--1--3,2--4--w},<>])
first sequence connect second and third sequence`],
    ['p', `now try join this pair method
@beatable([{0--1,2--w,x(1)--x(2)--x(3)},<>])
@out(x(3),{0,1,2,w})
if player can win and variable 3 be out this group
then variable 1 and variable 2 be in this group
@in(x(1),{0,1,2,w})
@in(x(2),{0,1,2,w})
me late explain why`],
    ['def', 'dot group', `in dot group . dot de amount be limited
each dot be different
startpoint . 4 . 6 and endpoint be dot group
variable 1 . variable 6 . 2 and 5 also be dot group
in startpoint . startpoint and 3 de sequence . first and second dot be same
so this benot dot group
empty dot group have 0 dot
group benot sequence
startpoint . 4 and 6 de group be 6 . 4 and startpoint de group`],
    ['p', `in this chapter . you can write 2 more type de sentence
dot be in dot group
@in(x(2),{0,1,3,5})
@in(8,{x(1),x(2),1,3})
dot be out dot group
@out(w,{x(2),x(5)})
@out(x(3),{})
same dot cannot be in group and out same group
you can end if by this pair sentence`],
    ['r31', 'end if by pair sentence', `first choose last no end de if de first wordline
late choose 2 you can use de wordline
in same stage . player can win and player cannot win
or same dot be in dot group and out same dot group
you can swap this pair wordline
game end this if and write new sentence by this if de first sentence
can win change into cannot win . cannot win change into can win
in change into out . out change into in
pair sentence for end if and this if de first sentence can have different type
example
@axiom3(1,{1})
@assumption(out(1,{1}))
@rule3.1(2,1,2)
@in(1,{1})`],
    ['def', 'write dot group', `in this game . first click group . second write each dot in group
if group have 1 or more dot . then game write de before group
if group have 2 or more dot . then game also write and word before last dot
click group . click 1
@{1}
click group . click 1 . click 2
@{1,2}
click group . click 1 . click 2 . click 3
@{1,2,3}
for empty group . first click group . second click empty
@{}
if you change dot de sequence . then group unchange
for write dot be in group de sentence
first click in . game write be in between 2 empty square
first square be for dot . second square be for group
example . click in . click 3 . click group . click 2 . click 3 . click y
@in(3,{2,3,x(2)})
if you first click out . then game write be out
@out(3,{2,3,x(2)})
you can write this pair sentence . but first sentence be yes and second sentence be no
in wordline or riddle . click in or out for copy sentence
click dot for copy dot . click group for copy group
you can start if by each you can write de sentence
example . click in . click x . click group . click 1 . click 2
@in(x(1),{1,2})`,'group'],
    ['p', `if dot and group be without variable
then you know whether sentence be yes
@out(2,{0,4,7})
@in(w,{0,3,6,w})
you how prove this sentence in game`],
    ['a3', 'constant and group', `write 1 constant and 1 dot group without variable
if group be with this dot . then game write dot be in group
otherwise game write dot be out group
click basic rule 3 . click 2 . click group . click startpoint . click 4 . click 7
@axiom3(2,{0,4,7})
@out(2,{0,4,7})
@axiom3(w,{0,3,6,w})
@in(w,{0,3,6,w})`],
    ['p', `you whether think this rule mean if sentence be yes then sentence be yes
first see dot and group . you know whether sentence be yes
second see game de rule . you how prove this sentence
in stage . you can think by player de move
in dot group . you can see each dot in group
in game . you write basic rule 3 . game write 1 sentence
plural me want choose rule for prove yes de sentence
but sentence be yes and you can prove sentence be 2 different idea`],
    ['p', `for understand variable . choose 1 constant for each variable
if same variable be in 2 position . then choose same constant
@in(x(1),{1,2,5})
if you choose 2 for variable 1 . then sentence be yes
if you choose 3 . then sentence be no
me late explain each and some
now some riddle give sentence to you before you start prove
you can use riddle give de sentence while you solve this riddle`],
    ['q', 1],
    ['q', 2],
    ['p', `if dot be in first group and each part in first group be in second group
then dot also be in second group
@in(x(1),{3,5})
@in(x(1),{3,5,7})`],
    ['r41', 'enlarge group', `early choose dot be in group de wordline . late write 1 dot
give this dot to group
if group early have this dot . then group unchange
first dot be in new group
example . first wordline
@in(x(1),{3,5})
@rule4.1(1,7)
@in(x(1),{3,5,7})`],
    ['p', `you also can join 2 sentence with same dot
@in(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
variable 2 unequal 3 and variable 2 unequal 5
@in(x(2),{2,7})
if first sentence change into out
@out(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
then variable 2 be out join de group
@out(x(2),{1,2,3,5,7,8})`],
    ['r42', 'join pair sentence', `choose 2 wordline with same dot
if dot be in first group and out second group
then in first group . erase each part in second group
dot be in new first group
if dot be out first group and out second group
then dot be out join de group
in join de group . each dot be different
you can swap pair wordline
if first and second wordline be dot be in group de sentence . then you cannot use this rule
example . first and second wordline
@in(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
@rule4.2(1,2)
@in(x(2),{2,7})`],
    ['p', `if dot be in group with 1 part . then dot and this part be same dot
@in(x(2),{3})
@beatable([{0--x(1),x(2)--w},<x(2)~{K(0)}>])
3 can replace variable 2 in sequence . in item func . or in sequence and item func
@beatable([{0--x(1),3--w},<x(2)~{K(0)}>])
@beatable([{0--x(1),x(2)--w},<3~{K(0)}>])
@beatable([{0--x(1),3--w},<3~{K(0)}>])`],
    ['r43', 'replace dot', `first choose dot be in group de wordline
this group must have 1 part
second choose 1 wordline with player can win . player cannot win . dot be in group or dot be out group
in you second choose de sentence . group de single part can replace you first choose de dot
choose some position . write all word in new sentence
you can first click replace . second click dot in each you choose de position . third click write
if you no write new sentence . then group de single part replace you first choose de dot in each position
other dot and other word unchange
example
8 th wordline
@in(x(3),{5})
4 th wordline
@beatable([{2--x(3),0--x(3)--x(4)--w},<>])
replace in first sequence
@rule4.3(8,4,beatable([{2--5,0--x(3)--x(4)--w},<>]))
replace in pair sequence
@rule4.3(8,4)
@beatable([{2--5,0--5--x(4)--w},<>])`],
    ['p', 'now try prove by riddle give de sentence'],
    ['q', 3],
    ['q', 4],
    ['q', 5],
    ['q', 6],
    ['q', 7],
    ['q', 8],
    ['q', 9],
    ['p', `if variable be in group without variable . then you can choose 1 constant in this group
in this group . constant de amount be limited
if variable be out this group . then you can choose 1 constant out this group
out this group . constant de amount be unlimit
so in de sentence can help you know more
in some stage . if player can win then variable be in group
in some stage . if player cannot win then variable be out group
see next 3 stage . think by player de move`],
    ['p', `@beatable([{0--1,x(1)--x(2),2--w},<>])
in first stage . if player can win
then variable 1 and variable 2 be in startpoint . 1 . 2 and endpoint de group
@beatable([{0--x(1)--1,2--x(2)--w},<>])
in second stage . if player can win
then variable 1 be in this group
or variable 2 be in this group . or variable 1 and variable 2 be same dot
you now cannot write or de sentence . but you can understand
@beatable([{0--x(1)--1,1--x(2)--w},<>])
in third stage . choose 1 constant for each variable
in each choose ness . player can move from startpoint to 1 . from 1 to endpoint
you cannot know variable 1 or variable 2 by player can win de sentence
in this stage . player cannot win de sentence be no`],
    ['p', `by rule 4 . 3 . you can prove stage de sentence by dot group de sentence
you how prove dot group de sentence by stage de sentence
in first stage . erase second sequence
@unbeatable([{0--1,2--w},<>])
without this sequence . player cannot win
so second sequence must help player win`],
    ['p', `in second sequence . if each dot be out startpoint . 1 . 2 and endpoint de group
then player cannot move from first or third sequence to second sequence
if 1 dot be in this group and each other dot be out this group
and player enter and leave second sequence
then player enter and leave by same dot
this no help player win
if second sequence have 3 dot . then this also be yes
this single dot can be first . second or last dot
player cannot leave by different dot`],
    ['r44', 'new sequence and dot group', `first choose player cannot win de wordline
second choose player can win de wordline
second stage be first stage with 1 more sequence . item func unchange
startpoint . endpoint . all dot in first stage de sequence and all dot with item join into 1 dot group
choose 2 dot in new sequence
pair dot can be same . same dot can be in plural position
in new sequence . for each other dot . choose this dot be out this group de wordline
in each out de wordline . group must be this same group
if other dot inexist . then no choose more wordline
game write you first choose de dot be in this group
swap pair dot for prove you second choose de dot be in this group
first example
8 th wordline
@unbeatable([{0--1,2--w},<>])
12 th wordline
@beatable([{0--1,x(1)--x(2)--x(3),2--w},<>])
4 th wordline
@out(x(2),{0,1,2,w})
@rule4.4(8,12,x(1),x(3),4)
@in(x(1),{0,1,2,w})`],
    ['p', `second example
5 th wordline
@unbeatable([{1--x(2),2--w},<>])
third wordline
@beatable([{1--x(2),x(1)--x(4)--x(6)--x(7),2--w},<>])
8 th wordline
@out(x(1),{x(2),0,1,2,w})
10 th wordline
@out(x(6),{x(2),0,1,2,w})
@rule4.4(5,3,x(7),x(4),8,10)
@in(x(7),{x(2),0,1,2,w})`],
    ['p', `third example
second wordline
@unbeatable([{0--x(2),2--w},<>])
4 th wordline
@beatable([{0--x(2),1--x(5)--1--x(5),2--w},<>])
in new sequence . 4 position have 2 different dot
@rule4.4(2,4,1,x(5))
@in(1,{x(2),0,2,w})`],
    ['q', 10],
    ['q', 11],
    ['hint', 'riddle 12', 'if you can use riddle 10 de sentence . then riddle 12 be simple\nbut other simple method also exist'],
    ['q', 12],
    ['q', 13],
    ['q', 14],
    ['hint', 'last 3 riddle', 'next 3 riddle be difficult\nyou can ignore this 3 riddle and late try solve'],
    ['q', 15],
    ['q', 16],
    ['q', 17]
  ]
}
