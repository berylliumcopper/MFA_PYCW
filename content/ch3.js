globalThis.BOOK[3] = {
  title: 'player cannot win',
  blocks: [
    ['p', `in first and second chapter . you prove this type de sentence
in this stage . player can win
if player cannot win . then you prove this by how
you whether can prove this by game de rule`],
    ['p', `you whether remember first chapter de 5 th riddle
@beatable([{4--5,0--1--2--3,5--6--7--w},<>])
in first chapter . me write
if you think player cannot win . then continue read
me know you no solve this riddle
me know this by how`],
    ['p', `first see this stage de dot and line
from startpoint . player can move to 1 . 2 and 3
player cannot move to 4 . 5 . 6 . 7 or endpoint
so player cannot win
now see first chapter de rule
by basic rule 1 . game write player can win
in this stage . 1 sequence connect startpoint and endpoint
so player can move from startpoint to endpoint
if player can win before you use rule 1 . 1 or rule 1 . 2 or rule 1 . 3
then player also can win after you use this rule
so in first chapter . all you can prove de sentence be yes
but 5 th riddle de sentence be no
so you cannot prove this sentence`],
    ['p', `you know player cannot win by player de move
you whether also can prove player cannot win by game de rule
in first and second chapter . game write 1 type de sentence
player can win
game no write player cannot win
so we must give new rule to game`],
    ['p', `in stage without lock
player can win ifthen startpoint and endpoint join by 1 or more line
now see stage with 2 sequence
if pair sequence no share dot
then player cannot move from first sequence to second sequence
if each sequence be without startpoint or without endpoint
then player cannot win
in this stage . key also no help player win`],
    ['a2', '2 sequence without same dot', `you first write 2 sequence . second write item func
if you no write item func . then each dot have 0 item
if pair sequence no share dot
each sequence be without startpoint or without endpoint
then in stage with this pair sequence and this item func . player cannot win
line can be with lock . dot can be with key
@axiom2(0--1--3,2--4--w)
@unbeatable([{0--1--3,2--4--w},<>])
@axiom2(0-L(3)-1,2--2,<1~{K(3)}>)
@unbeatable([{0-L(3)-1,2--2},<1~{K(3)}>])`],
    ['p', 'try prove by basic rule 2'],
    ['q', 1],
    ['q', 2],
    ['p', `you whether can prove this sentence
@unbeatable([{0--1,2--3,4--5},<>])
this stage have 3 sequence
but in basic rule 2 . stage have 2 sequence
me want explain other method`],
    ['p', `example . in first stage . you want prove player cannot win
you start if by player can win
in this if . you can use player can win de sentence
if you can write this pair sentence by game de rule
in 1 stage . player can win
in same stage . player cannot win
then you can end this if
because this pair sentence cannot be yes on same time
so this if de first sentence be no
in first stage . player cannot win`],
    ['r31', 'end if', `in all you no end de if . you first choose last if de first wordline
you second choose player can win de wordline
you third choose player cannot win de wordline
in this pair wordline . stage must be same
this mean sequence group be same and item func be same
you can swap this pair wordline
this stage and this if de first wordline de stage can be different
game end this if
if you start this if by player can win . then game write player cannot win
if you start this if by player cannot win . then game write player can win
in new wordline . stage be this if de first wordline de stage
example . you early write 2 wordline
@axiom2(0--1,2--w)
@assumption(beatable([{0--1,2--w},<>]))
you late end if
@rule3.1(2,2,1)
@unbeatable([{0--1,2--w},<>])`],
    ['hint', 'if de 4 question', `if you understand start if and end if . then you can ignore next 4 question
otherwise . before you read me de answer . try answer by self`],
    ['p', `first question
you start if by 1 sentence
in this if . game write second sentence by rule
you whether prove second sentence
no . you know this
if first sentence be yes . then second sentence be yes
but first sentence can be no
example . in this if . you can use first sentence
if start if by 1 sentence mean prove this sentence . then you can prove each sentence
in same stage . you can prove player can win and player cannot win`],
    ['p', `second question
you early prove 1 sentence . late start if by other sentence
in this if . you whether can use you early prove de sentence
yes . before you start if . you can prove this sentence
after you start if . you also can prove this sentence by same method
if you can use 1 wordline before you start if
then in this if . you also can use this wordline`],
    ['hint', 'if and then', `in this example . x and y be 2 sentence
if x then y
this no mean x early and y late
this also no mean because x so y
in logic . if x be yes and y be no . then this sentence be no
otherwise this sentence be yes
so if x then y mean x be no or y be yes
if x be yes and y be yes . then this sentence be yes
if x be no and y be yes . then this sentence also be yes`],
    ['p', `in this example . x and y unchange
each be yes or no
in logic . x but y mean x and y
in some sentence . person use if and then for explain each object
example . ifall object be z
thenall if first sentence with z be yes . then second sentence with z be yes
me late explain this`],
    ['p', `third question
you want prove 1 sentence
if you want prove player cannot win . then you start if by player can win
if you want prove player can win . then you start if by player cannot win
in this if . game write 2 sentence
this pair sentence cannot be yes on same time
by rule 3 . 1 . game write you want prove de sentence
in all 3 sentence . which sentence be in this if
this pair sentence be in this if
but by rule 3 . 1 . game end this if
so you want prove de sentence be out this if
if you start this if in other if . then game no end you early start de if`],
    ['p', `4 th question
after you end this if . you whether can use this pair wordline
no . if you also can use this pair wordline after you end this if
then in same stage . you can prove player can win and player cannot win
by rule 3 . 1 . game write new wordline
you can use this wordline
if you can use 1 wordline before you start this if
then you also can use this wordline after you end this if
but you cannot use this if de first wordline or other wordline in this if`],
    ['p', `you can start new if in this if
you must first end new if
after you end this if . you can end you early start de if
while you start if . game draw 1 small square on first wordline de left
in this if . game draw 1 vertical line from this square to last wordline de left
if you start new if in this if . then game draw 1 more vertical line
if some if no end . then you no solve this riddle
in all you can write de sentence . choose 1 for start if
you can start if while you no know whether this sentence be yes`],
    ['def', 'sentence de type', `in this chapter . you can write 2 type de sentence
player can win
player cannot win
first chapter de 5 th riddle de sentence be first type
you can start if by this sentence . but this sentence be no
now see other sentence
x be in 1 . 2 and 4 de group
this sentence benot first type . also benot second type
so in this chapter . you cannot start if by this sentence`],
    ['as', 'if', `click if for start if . write 1 sentence
this be new if de first wordline
in this if . you can use this wordline and all you early can use de wordline
for write stage de sentence . first click can win or cannot win
second write each sequence and item func
if stage have 0 sequence . then click empty
@assumption(beatable([{0--1--2,3--4--5},<>]))
@assumption(unbeatable([{0--1--2,2--4--w},<3~{K(1)}>]))
if 8 th wordline de sentence be this
@beatable([{0--1,3--4--w},<>])
then you can start if by same sentence
@assumption(step(8))`],
    ['def', 'copy sentence', `in riddle . click can win or cannot win for copy stage de sentence
you also can click question for copy riddle de sentence
@goal()
in wordline . click can win or cannot win for copy this sentence
you also can write wordline and number for copy this sentence
@step(8)
copy sentence mean write same sentence by self
after you end if . you also can copy this if de first sentence and each other sentence in this if
but you cannot use this if de wordline for prove
copy sentence no mean prove sentence`],
    ['p', 'now try use if and rule 3 . 1'],
    ['q', 3],
    ['q', 4],
    ['q', 5],
    ['p', `now recall second chapter de lock and key
if each dot in stage be without fit this lock de key
then player cannot picklock this lock
so new line with this lock no help player win`],
    ['r32', 'lock without key', `you first choose player cannot win de wordline
you second write 2 dot . third write lock de number
this number be 0 or positive integer
in this stage . if some dot have key or single key with this number
then you cannot use this rule
otherwise . game connect this pair dot by 1 line with this lock
in new stage . sequence group have 1 more sequence . item func unchange
player cannot win
example . first wordline
@unbeatable([{0--1,2--w},<>])
@rule3.2(1,1,2,4)
@unbeatable([{1-L(4)-2,0--1,2--w},<>])`],
    ['p', `lock without key prevent player move
which key no help player win
if player cannot move to dot with key . then player cannot take this key
now see 1 stage
in this stage . player cannot win
1 sequence without lock connect 1 dot and endpoint
if player can move to this dot . then player can win
so player cannot move to this dot
if you locate key on this dot . then player also cannot win`],
    ['r33', 'key and sequence without lock', `you first choose player cannot win de wordline
you second write 1 dot . key de number and sequence de number
key de number be 0 or positive integer
sequence de number be positive integer
this sequence must be without lock
first dot be you write de dot and last dot be endpoint
or first dot be endpoint and last dot be you write de dot
you third write yes for key . or no for single key
if you no write last word . then game choose yes
game locate 1 more key or single key on you write de dot
other item and all sequence unchange
in new stage . player cannot win
example . first wordline
@unbeatable([{0--1,2--w},<>])
@rule3.3(1,2,4,2,0)
@unbeatable([{0--1,2--w},<2~{K*(4)}>])`],
    ['p', 'now try lock and key de riddle'],
    ['q', 6],
    ['q', 7],
    ['q', 8],
    ['q', 9],
    ['q', 10]
  ]
}
