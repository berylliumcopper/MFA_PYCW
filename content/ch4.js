globalThis.BOOK[4] = {
  title: 'variable',
  blocks: [
    ['p', `in first . second and third chapter . you know each dot in stage
example . see this pair stage
@beatable([{0--2--4,2--3--6,3--7--w},<>])
@unbeatable([{0--2--4,3--7--w},<>])
in first stage . player can move from startpoint to 2 . from 2 to 3 . from 3 to 7 . from 7 to endpoint
in second stage . player cannot move from 2 to 3
so before you start prove . you know whether player can win
now me want give unknow de dot to stage`],
    ['p', `in first stage . x replace first sequence de second dot
y replace third sequence de first dot
@beatable([{0--x(1)--4,2--3--6,x(2)--7--w},<>])
if x equal 2 and y equal 3 . then player can win
if x equal 4 and y equal 7 . then player cannot win
x and y be what
me no answer this question
you whether can prove 1 sentence while you unknow x and y`],
    ['def', 'dot', `in math . constant be unchange de number
variable be change de number or unknow de number
in this game . dot have 2 type
first type be constant
startpoint . each positive integer and endpoint be constant
second type be variable
for write variable . first click variable . second write 1 positive integer
you also can click x . y . z . w . x5 . x6 or x7
x be first variable . y be second variable . z be third variable . w be 4 th variable
x5 be 5 th variable . x6 be 6 th variable . x7 be 7 th variable
in game de rule . x . y and x6 be 3 different dot
x can equal 6 . but x and 6 be different symbol
so in game de rule . x and 6 also be different dot`],
    ['def', 'sequence', `in sequence . dot de amount be positive integer
same dot can be in 2 or more position
in sequence . each near de pair dot join by 1 line
each line be without lock or with 1 lock
lock de number be 0 or positive integer
example
@0--x(1)-L(3)-x(1)--2
second dot and third dot be same dot
if you write dot and lock from last to first . then in this game . sequence unchange
@2--x(1)-L(3)-x(1)--0`],
    ['def', 'item func', `all constant and all variable join into all dot de group
in this game . item func on each dot be this dot de item de group
example . item func on x be x de item de group
in each group . item de amount be limited
1 group can have 2 or more same item
have item de dot de amount be limited
each other dot have 0 item`],
    ['def', 'stage', `stage be 2 object de pair
first object be sequence group
in this group . sequence de amount be limited
this group can have 0 sequence
this group also can have 2 or more same sequence
second object be item func on all dot`],
    ['a2', 'sequence without variable', `now . if some sequence have variable . then you cannot use basic rule 2
you first write 2 sequence without variable . second write item func
item func can be with variable
if you no write item func . then each dot have 0 item
if pair sequence no share dot
each sequence be without startpoint or without endpoint
then in stage with this pair sequence and this item func . player cannot win
@axiom2(0--1,2--w,<x(1)~{K(0)}>)
@unbeatable([{0--1,2--w},<x(1)~{K(0)}>])`],
    ['p', `you unknow x and y
if you know player can win . then you whether know more
@beatable([{0--x(1)--4,x(2)--7--w},<>])
if player can win . then pair sequence share 1 or more dot
so x equal 7 or x be endpoint
or y be startpoint or y equal 4
or x and y be same dot
before you know player can win . you unknow this`],
    ['p', `now . if you know x and y be in which group
then you whether can know player can win
@in(x(1),{1,3})
@in(x(2),{2,4})
in next stage . if this pair sentence be yes . then player can win
@beatable([{x(1)--x(2),0--1--3,2--4--w},<>])
because x equal 1 or x equal 3 . y equal 2 or y equal 4
so first sequence connect second and third sequence`],
    ['p', `now try use this pair method on same time
@beatable([{0--1,2--w,x(1)--x(2)--x(3)},<>])
@out(x(3),{0,1,2,w})
if player can win and z be out startpoint . 1 . 2 and endpoint de group
then x and y be in this group
@in(x(1),{0,1,2,w})
@in(x(2),{0,1,2,w})
me late explain why`],
    ['def', 'dot group', `in dot group . dot de amount be limited
each dot be different
startpoint . 4 . 6 and endpoint be dot group
x . x6 . 2 and 5 also be dot group
in startpoint . startpoint and 3 de sequence . first and second dot be same
but in dot group . startpoint be single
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
now see this pair sentence
x be in 1 and 2 de group
x be out 1 and 2 de group
this pair sentence cannot be yes on same time
so you can end if by this pair sentence`],
    ['r31', 'end if by pair sentence', `in all you no end de if . you first choose last if de first wordline
you late choose 2 you can use de wordline for end this if
in same stage . player can win and player cannot win
or same dot be in 1 group and out same group
you can swap this pair wordline
game end this if
game copy this if de first sentence and modify this sentence
can win change into cannot win . cannot win change into can win
be in change into be out . be out change into be in
example . you can start if by player can win
in this if . if x be in 1 group and out same group
then you can end this if . game write player cannot win
example
@axiom3(1,{1})
@assumption(out(1,{1}))
@rule3.1(2,1,2)
@in(1,{1})`],
    ['def', 'write dot group', `you first click group . second write each dot in group
if group have 1 or more dot . then game write de group on last dot de right
if group have 2 or more dot . then game write and word on last dot de left
click group . click 1
@{1}
click group . click 1 . click 2
@{1,2}
click group . click 1 . click 2 . click 3
@{1,2,3}
if group have 0 dot . then first click group . second click empty
@{}
if you change dot de sequence . then group unchange
for write dot be in group de sentence . first click in
game write be in between 2 empty square
write dot in first square . write group in second square
example . click in . click 3 . click group . click 2 . click 3 . click y
@in(3,{2,3,x(2)})
if you first click out . then game write be out
@out(3,{2,3,x(2)})
you can write this pair sentence . but first sentence be yes and second sentence be no
in wordline or riddle . click in or out for copy sentence
click dot for copy dot . click group for copy group
in all you can write de sentence . choose 1 for start if
example . click in . click x . click group . click 1 . click 2
@in(x(1),{1,2})`,'group'],
    ['p', `if dot and group be without variable
then you know whether sentence be yes
@out(2,{0,4,7})
@in(w,{0,3,6,w})
in this game . you prove this pair sentence by how`],
    ['a3', 'constant and group', `you first write 1 constant . second write 1 dot group without variable
if group be with this constant . then game write this constant be in group
otherwise game write this constant be out group
in riddle or wordline . you also can click in or out for copy dot and group
click basic rule 3 . click 2 . click group . click startpoint . click 4 . click 7
@axiom3(2,{0,4,7})
@out(2,{0,4,7})
@axiom3(w,{0,3,6,w})
@in(w,{0,3,6,w})`],
    ['p', `you whether think basic rule 3 mean this
if sentence be yes . then sentence be yes
now see this pair question
first question . this sentence whether be yes
in stage . you can think by player de move
in dot group . you can see each dot in group
example . 2 benot startpoint . 2 unequal 4 and 2 unequal 7
so 2 be out startpoint . 4 and 7 de group
second question . you whether can prove this sentence by game de rule
yes . you can prove this by basic rule 3
sentence be yes and you can prove this sentence be 2 different idea`],
    ['p', `if sentence have variable . then first choose 1 constant for each variable
if same variable be in 2 position . then choose same constant
@in(x(1),{1,2,5})
if x equal 2 . then this sentence be yes
if x equal 3 . then this sentence be no
so while you unknow x . you no know whether this sentence be yes
me late explain each and some
now . before you start prove . some riddle give 1 or more sentence to you
while you solve this riddle . you can use riddle give de sentence`],
    ['q', 1],
    ['q', 2],
    ['p', `if dot be in first group and each part in first group be in second group
then dot also be in second group
@in(x(1),{3,5})
@in(x(1),{3,5,7})`],
    ['r41', 'enlarge group', `you first choose dot be in group de wordline
you second write 1 dot
game give you write de dot to group
if group early have this dot . then group unchange
in new wordline . first dot be in new group
example . first wordline
@in(x(1),{3,5})
@rule4.1(1,7)
@in(x(1),{3,5,7})`],
    ['p', `you also can use 2 sentence with same dot
@in(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
by second sentence . y unequal 3 and y unequal 5
so in first group . y equal 2 or y equal 7
@in(x(2),{2,7})
in first sentence . if out word replace in word
@out(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
then pair group join into 1 group . y be out this group
@out(x(2),{1,2,3,5,7,8})`],
    ['r42', 'same dot and 2 group', `choose 2 wordline with same dot
if this dot be in first group and out second group
then in first group . game erase each dot in second group
in new wordline . this dot be in new first group
if this dot be out first group and out second group
then pair group join into 1 group
in new group . each dot be different
in new wordline . this dot be out new group
you can swap this pair wordline
if this dot be in first group and in second group . then you cannot use this rule
example . first and second wordline
@in(x(2),{2,3,5,7})
@out(x(2),{1,3,5,8})
@rule4.2(1,2)
@in(x(2),{2,7})`],
    ['p', `if dot be in group with 1 part . then dot and this part be same dot
@in(x(2),{3})
@beatable([{0--x(1),x(2)--w},<x(2)~{K(0)}>])
in second sequence . 3 can replace y
@beatable([{0--x(1),3--w},<x(2)~{K(0)}>])
or in item func . 3 can replace y
@beatable([{0--x(1),x(2)--w},<3~{K(0)}>])
or in second sequence and item func . 3 can replace y
@beatable([{0--x(1),3--w},<3~{K(0)}>])`],
    ['r43', 'replace dot', `you first choose dot be in group de wordline
this group must have 1 part
you second choose 1 wordline
this wordline de sentence be player can win . player cannot win . dot be in group or dot be out group
in this sentence . first group de single part can replace first sentence de first dot
example . if first sentence be y be in 3 de group . then 3 can replace y
in second sentence . you can choose some y and write new sentence
you also can click replace . click each you choose de y . click write
if you no write new sentence . then 3 replace all y
other dot and other word unchange
example
8 th wordline
@in(x(3),{5})
4 th wordline
@beatable([{2--x(3),0--x(3)--x(4)--w},<>])
in first sequence . 5 replace z
@rule4.3(8,4,beatable([{2--5,0--x(3)--x(4)--w},<>]))
in pair sequence . 5 replace z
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
    ['p', `if x be in 3 and 5 de group . then x equal 3 or x equal 5
if x be out this group . then x unequal 3 and x unequal 5
in this group . constant de amount be 2
out this group . constant de amount be unlimit
so by first sentence . you know more
in some stage . if player can win . then you know x be in which group
in some stage . if player cannot win . then you know x be out which group
see next 3 stage . think by player de move`],
    ['p', `@beatable([{0--1,x(1)--x(2),2--w},<>])
in first stage . if player can win
then x and y be in startpoint . 1 . 2 and endpoint de group
@beatable([{0--x(1)--1,2--x(2)--w},<>])
in second stage . if player can win
then x be in this group
or y be in this group . or x and y be same dot
you understand this sentence . but in this chapter . you cannot write sentence with or word
@beatable([{0--x(1)--1,1--x(2)--w},<>])
in third stage . choose 1 constant for each variable
ifall constant be x . constant be y
thenall player can move from startpoint to 1 . from 1 to endpoint
so by player can win de sentence . you cannot know x or y
in this stage . player cannot win de sentence be no`],
    ['p', `you can use dot group de sentence and rule 4 . 3 for prove stage de sentence
if you know player can win . then you prove dot group de sentence by how
now see first stage
erase second sequence
@unbeatable([{0--1,2--w},<>])
without this sequence . player cannot win
so second sequence must help player win`],
    ['p', `in second sequence . if each dot be out startpoint . 1 . 2 and endpoint de group
then player cannot move from first or third sequence to second sequence
if 1 dot be in this group and each other dot be out this group
then player cannot enter and leave second sequence by 2 different dot
if player enter and leave this sequence . then player enter and leave by same dot
this no help player win
so in first stage . x and y must be in this group
if second sequence have 3 dot . then you also can think by this method
if first dot or second dot or third dot be single dot in this group
then player also cannot enter and leave by 2 different dot`],
    ['r44', 'new sequence and dot group', `you first choose player cannot win de wordline
you second choose player can win de wordline
second stage be first stage with 1 more sequence . item func unchange
in first stage . startpoint . endpoint . all dot in all sequence and all dot with item join into 1 dot group
you third choose 2 dot in new sequence
you can choose same dot . same dot can be in 2 or more position
now see each other dot in new sequence
for each other dot . choose 1 wordline
this wordline de sentence be this dot be out this group
in each you choose de wordline . dot group must be same
if other dot inexist . then you can click answer
in new wordline . you choose de first dot be in this group
swap this pair dot for prove you choose de second dot be in this group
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
in new sequence . first and third dot be 1 . second and last dot be x5
in this sequence . 1 and x5 de other inexist
@rule4.4(2,4,1,x(5))
@in(1,{x(2),0,2,w})`],
    ['q', 10],
    ['q', 11],
    ['hint', '12 th riddle', 'if you can use 10 th riddle de sentence . then 12 th riddle be simple\nbut other simple method also exist'],
    ['q', 12],
    ['q', 13],
    ['q', 14],
    ['hint', 'last 3 riddle', 'next 3 riddle be difficult\nyou can ignore last 3 riddle and late try solve'],
    ['q', 15],
    ['q', 16],
    ['q', 17]
  ]
}
