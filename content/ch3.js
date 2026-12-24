globalThis.BOOK[3] = {
  title: 'player cannot win',
  blocks: [
    ['p', `in first and second chapter . you prove player can win in some stage
if player cannot win . then you how prove this
you whether can prove this by game de rule`],
    ['p', `you whether remember chapter 1 de riddle 5
@beatable([{4--5,0--1--2--3,5--6--7--w},<>])
me early talk . if you think player cannot win then continue read
me know you no prove this sentence
me how know this`],
    ['p', `first see dot and line
player can move from startpoint to 1 . 2 and 3
player cannot move from startpoint to 4 . 5 . 6 . 7 or endpoint
so in this stage . player cannot win
now see first chapter de rule
by basic rule 1 . game write player can win de sentence
in this sentence de stage . player can move from startpoint to endpoint
if player can win before use rule 1 . 1 or rule 1 . 2 or rule 1 . 3
then player also can win after use this rule
so by first chapter de rule . you can prove some sentence
each you can prove de sentence be yes
but this riddle de sentence be no
so you cannot prove this sentence`],
    ['p', `you whether can prove player cannot win
you can explain by player de move
but in first and second chapter . game write 1 type de sentence
player can win
game no write player cannot win de sentence
so plural me must give new rule to game`],
    ['p', `in stage without lock
player can win ifthen player can move by line from startpoint to endpoint
in stage with 2 sequence without same dot
player cannot move from first sequence to second sequence
if each sequence be without startpoint or without endpoint
then player cannot win
key no help player move between this pair sequence`],
    ['a2', '2 sequence without same dot', `early write 2 sequence . late write item func
if you no write item func . each dot be without item
if pair sequence be without same dot
and each sequence be without startpoint or without endpoint
then in stage with this pair sequence and this item func . player cannot win
sequence can be with lock . dot can be with key
@axiom2(0--1--3,2--4--w)
@unbeatable([{0--1--3,2--4--w},<>])
@axiom2(0-L(3)-1,2--2,<1~{K(3)}>)
@unbeatable([{0-L(3)-1,2--2},<1~{K(3)}>])`],
    ['p', 'try prove by basic rule 2'],
    ['q', 1],
    ['q', 2],
    ['p', `you whether can prove this
@unbeatable([{0--1,2--3,4--5},<>])
stage have 3 sequence
in basic rule 2 . stage have 2 sequence
me want explain other method`],
    ['p', `you want prove 1 sentence
first think . if this sentence be no then what
start if by this sentence be no
example . in this if . game write 2 sentence by rule
in 1 stage . player can win
in same stage . player cannot win
this pair sentence cannot be yes on same time
so this if de first sentence be no
you want prove de sentence be yes`],
    ['r31', 'end if', `first choose last no end de if de first wordline
second choose player can win de wordline
third choose player cannot win de wordline
in you second and third choose de wordline . stage must be same
sequence group and item func must be same
you can swap you second and third choose de wordline
this stage and this if de stage can be different
game end this if
if you start this if by player can win . then game write player cannot win
if you start this if by player cannot win . then game write player can win
in new wordline . stage be this if de stage
example . first write 2 wordline
@axiom2(0--1,2--w)
@assumption(beatable([{0--1,2--w},<>]))
late end if
@rule3.1(2,2,1)
@unbeatable([{0--1,2--w},<>])`],
    ['hint', 'if de 4 question', `if you know how start and end if . then you can ignore next 4 question
otherwise think by self before read me de answer ness`],
    ['p', `first question
you start if by sentence 1
in this if . game write sentence 2 by rule
you whether prove sentence 2
no . you use sentence 1
example . in this if . you can use sentence 1
if start if by sentence 1 mean prove sentence 1 . then you can prove each sentence
in same stage . you can prove player can win and player cannot win`],
    ['p', `second question
before start if . you can use sentence 2
after start if by sentence 1 . you whether can use sentence 2
yes . without sentence 1 . you can use sentence 2
so with sentence 1 . you also can use sentence 2
if you can use 1 sentence before start if
then after start 1 more if . you also can use this sentence`],
    ['hint', 'if and then', `in this question . x and y be 2 sentence
if x then y
this no mean x early and y late
this also no mean because x so y
in logic . if x be yes and y be no . then this sentence be no
otherwise this sentence be yes
so this sentence mean x be no or y be yes
if y be yes . then this sentence be yes`],
    ['p', `in this question . x and y unchange
each be yes or no
in logic . but mean and
in person de language . in some sentence . if x then y mean this
ifall object be z . thenall if first sentence with z be yes then second sentence with z be yes
me late explain this`],
    ['p', `third question
you start if by sentence 1 be no
in this if . game write sentence 2 and sentence 3
this pair sentence cannot be yes on same time
by rule 3 . 1 . game write sentence 1 be yes
which sentence be in this if
sentence 2 and sentence 3 be in this if
by rule 3 . 1 . game end this if
so new wordline de sentence be out this if
if you start this if in other if . then game no end early start de if`],
    ['p', `4 th question
after end this if . you whether can use sentence 2 and sentence 3
no . if you also can use this pair sentence out this if
then out this if . you can prove player can win and player cannot win in same stage
you can use end this if de new wordline
if you can use 1 wordline before start this if
then you also can use this wordline after end this if
you cannot use this if de first wordline or other wordline in this if`],
    ['p', `you can start new if in if
you must first end last no end de if
if some if no end . then you no solve this riddle
you can start if by each you can write de sentence
you can start if while you unknow this sentence be yes or no`],
    ['def', 'sentence de type', `in this chapter . you can write 2 type de sentence
player can win
player cannot win
first chapter de riddle 5 de sentence be first type
but this sentence be no
variable 1 be in 1 . 2 and 4 de group
this be other type . you now cannot write this type de sentence`],
    ['as', 'if', `write if and 1 sentence for start if
this be new if de first wordline
in this if . you can use this wordline and you early can use de wordline
for stage de sentence . first write can win or cannot win
late write each sequence and item func
if stage have 0 sequence . then write empty
@assumption(beatable([{0--1--2,3--4--5},<>]))
@assumption(unbeatable([{0--1--2,2--4--w},<3~{K(1)}>]))
if 8 th wordline de sentence be this
@beatable([{0--1,3--4--w},<>])
then you can start if with same sentence
@assumption(step(8))`],
    ['def', 'copy sentence', `in riddle . click can win or cannot win for copy stage de sentence
you also can click question for copy riddle de sentence
@goal()
in wordline . click can win or cannot win for copy this sentence
you also can write wordline and number for copy this sentence
@step(8)
copy sentence mean write same sentence by self
after end if . you also can copy in this if de sentence
but you cannot choose in this if de wordline for use rule
copy sentence no mean prove sentence`],
    ['p', 'now try use if and rule 3 . 1'],
    ['q', 3],
    ['q', 4],
    ['q', 5],
    ['p', `now recall second chapter de lock and key
if each dot in stage be without fit this lock de key
then player cannot picklock this lock
so new line with this lock no help player win`],
    ['r32', 'lock without key', `choose player cannot win de wordline
write 2 dot . late write lock de number
this number be 0 or positive integer
in this stage . each dot must be without key and single key with this number
connect pair dot by 1 line with this lock
give this new sequence to stage . item func unchange
in new stage . player cannot win
example . first wordline
@unbeatable([{0--1,2--w},<>])
@rule3.2(1,1,2,4)
@unbeatable([{1-L(4)-2,0--1,2--w},<>])`],
    ['p', `lock without key prevent player move
which key no help player win
if player cannot move to dot with key . then player cannot take this key
in 1 stage . player cannot win
in this stage . 1 sequence without lock connect 1 dot and endpoint
if player can move to this dot then player can win
so player cannot move to this dot`],
    ['r33', 'key on dot with road to endpoint', `choose player cannot win de wordline
write dot . key de number . sequence de number
key de number be 0 or positive integer
sequence de number be positive integer
this sequence must be without lock
first dot and last dot be you write de dot and endpoint
or first dot and last dot be endpoint and you write de dot
last write yes for key . or no for single key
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
