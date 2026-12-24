globalThis.BOOK[5] = {
  title: 'logic . each and some',
  blocks: [
    ['p', `from chapter 1 to chapter 4 . you can write 4 type de sentence
player can win
player cannot win
dot be in group
dot be out group
me want connect plural sentence into 1 sentence
first see this stage
@beatable([{0--x(1),x(2)--w},<>])
you whether can write 1 sentence by x and y
if this sentence be yes . then player can win
if player can win . then this sentence be yes`],
    ['p', `first sentence
@in(x(1),{x(2)})
if x and y be same dot . then player can move from startpoint to x and from y to endpoint
but if x be endpoint and y be startpoint . then player also can win
in this example . first sentence be no
so if first sentence be yes . then player can win
but if player can win . first sentence can be no`],
    ['hint', 'if and then', `if first sentence be yes . then second sentence be yes
this mean if second sentence be no . then first sentence be no
if second sentence be yes . first sentence can be yes or no
if first sentence be yes then second sentence be yes
if second sentence be yes then first sentence be yes
this pair sentence mean first sentence ifthen second sentence`],
    ['p', `second sentence
@in(x(1),{w})
third sentence
@in(x(2),{0})
if second sentence be yes . then player can win by first sequence
if third sentence be yes . then player can win by second sequence
if x equal 1 and y equal 1 . then second sentence and third sentence be no
but player can move from startpoint to 1 and from 1 to endpoint
you whether can answer by all 3 sentence`],
    ['p', `if player can win by first sequence without second sequence . then x be endpoint
if player can win by second sequence without first sequence . then y be startpoint
if player can win and must move by pair sequence . then x and y be same dot
if player can win . then in this 3 sentence de group . some be yes
if some be yes . then player can win
player can win ifthen first sentence or second sentence or third sentence be yes
in prev chapter . you cannot write this by 1 sentence
now me explain 4 method for write new sentence`],
    ['p', `first method . connect 2 sentence by or word
in x and y de group . if some be yes . then x or y be yes
if x be yes and y be yes . then x or y be yes
if x be no and y be no . then x or y be no
4 morethan 3 or 4 equal 3 be yes
1 plus 1 equal 2 or 1 plus 1 equal 2 be yes
0 equal 1 or 1 equal 2 be no
for connect 3 sentence . first connect first sentence and second sentence
second connect this new sentence and third sentence
@or(or(in(x(1),{x(2)}),in(x(1),{w})),in(x(2),{0}))`],
    ['p', `second method . connect 2 sentence by and word
if x be yes and y be yes . then x and y be yes . x or y be yes
if x be yes and y be no . then x and y be no . x or y be yes
if x be no and y be yes . then x and y be no . x or y be yes
if x be no and y be no . then x and y be no . x or y be no
4 morethan 3 and 9 morethan 8 be yes
0 equal 1 and 1 equal 2 be no
4 morethan 3 and 4 equal 3 be no`],
    ['p', `third method . if first clause then second clause
recall chapter 3
this sentence be no ifthen first clause be yes and second clause be no
if 0 equal 1 then 1 equal 2 . this sentence be yes
if 0 equal 1 then 1 equal 1 . this sentence be yes
if 1 equal 1 then 2 equal 2 . this sentence be yes
if 1 plus 1 equal 2 then 1 plus 1 equal 3 . this sentence be no`],
    ['p', `last method . first write no word . second write 1 sentence
no yes be no . no no be yes
0 equal 1 be no . 0 unequal 1 be yes
1 plus 1 equal 2 be yes . 1 plus 1 unequal 2 be no`],
    ['def', 'sentence', `start by 4 type de sentence from chapter 4
if x and y be sentence . then x or y be sentence . x and y be sentence
connect x and y by if word and then word . result also be sentence
if x be sentence . then no x also be sentence
you can connect new sentence by same method
so sentence de word de amount be without limit
you must write each sentence by this method or by prev chapter de method`],
    ['def', 'write computer sentence', `in this example . x and y be sentence
for x or y . first click or . game write or word between 2 empty square
second write x . third write y
@or(in(1,{1}),out(1,{1}))
for x and y . first click and . second write x . third write y
@and(in(1,{1}),in(2,{2}))
for if x then y . first click if . game write then word for you
second write x . third write y
@imp(in(1,{1}),not(out(1,{1})))
for no x . first click no word . second write x
@not(in(1,{2}))
click empty square for choose position
you choose de empty square de outline be bright
you also can first choose second square for write y
if word in computer sentence de first position mean start if
if word in sentence with 2 clause connect first clause and second clause`],
    ['def', 'clause in sentence', `recall arithmetic clause with by
4 minus plusness by 2 plus 1 equal 4 minus 3 equal 1
in this game . if x or y be clause in other sentence
then game write or ness by x or y
you also first click or . second write x . third write y
example . click no . click or . write first clause . write second clause
@not(or(in(1,{1}),out(1,{1})))
if x and y be clause in other sentence
then game write and ness by x and y
in next example . first click if . second click and
write pair clause for and
last write second clause for if
@imp(and(in(1,{1}),in(2,{2})),in(1,{1,2}))
if x then y de write method unchange`],
    ['p', `in write window . click connect pair clause de word for choose this sentence
click erase . 1 empty square replace this sentence
click anti for anti prev modify ness
if you choose and word and click or . then or replace and
pair clause unchange
in riddle or wordline . click connect pair clause de word for copy this sentence
for copy x or y . click or word
for copy x and y . click and word
for copy if x then y . click if word
in group . and word connect dot
for copy group . click group word
example . 6 th wordline
@not(not(in(x(2),{1,2})))
click in word for copy this clause
@in(x(2),{1,2})
in third wordline
@imp(in(2,{1,2}),not(in(1,{1,2})))
click no word for copy second clause
@not(in(1,{1,2}))
in second clause . click in word
@in(1,{1,2})
you can copy clause without prove this clause`],
    ['hint', 'always be yes', `next basic rule be difficult
first see example
in this example . x and y be sentence
x or y whether be yes
me unknow . because me unknow x and y whether be yes
x or no x whether be yes
if x be yes . then first clause be yes
if x be no . then second clause be yes
so x or no x always be yes`],
    ['p', `x and no x never be yes
if x and y be no . then x be no or y be no
some sentence with many word also always be yes
you can prove this by self
but after prove this . you also unknow x whether be yes
nextword explain always be yes de logic sentence`],
    ['def', 'logic sentence', `sentence word with positive integer be sentence symbol
each sentence symbol be logic sentence
if x and y be logic sentence
then x or y be logic sentence
x and y be logic sentence
connect x and y by if word and then word . result also be logic sentence
no x be logic sentence
you must write each logic sentence by this method
@and(p(1),imp(p(2),p(3)))
@imp(or(p(1),p(2)),p(1))
logic sentence be without dot and stage`],
    ['def', 'write logic sentence', `for write sentence symbol 1 . click sentence . click 1
example . connect 2 clause by and word
@and(or(p(1),p(2)),or(p(3),p(4)))
click and
click or . write sentence 1 . write sentence 2
click or . write sentence 3 . write sentence 4
game write or word between sentence 1 and sentence 2
game also write or word between sentence 3 and sentence 4`,'logic'],
    ['def', 'yes and no de func', `choose 1 or 0 for each sentence symbol
1 mean yes . 0 mean no
in same func . same symbol de number unchange
func on each logic sentence equal 1 or 0
if you connect 2 clause by and word . then result equal 1 ifthen each clause de number equal 1
if you connect 2 clause by or word . then result equal 0 ifthen each clause de number equal 0
if you connect 2 clause by if word and then word
then result equal 0 ifthen first clause de number equal 1 and second clause de number equal 0
if you write no word before 1 clause . then result equal 1 ifthen this clause de number equal 0
you can calculate this result by func on each symbol in this sentence
other symbol no change this result`],
    ['def', 'always be yes de logic sentence', `ifall you choose 1 or 0 for each symbol
thenall func on this logic sentence equal 1
this mean this logic sentence always be yes
@or(p(1),not(p(1)))
@not(and(p(1),not(p(1))))
@imp(not(and(p(1),p(2))),or(not(p(1)),not(p(2))))
@imp(imp(p(1),imp(p(2),p(3))),imp(imp(p(1),p(2)),imp(p(1),p(3))))
try by self . result never equal 0`],
    ['p', `you cannot prove logic sentence with sentence symbol in this game
you how change logic sentence into sentence with dot or stage
@or(p(1),p(2))
first sentence replace sentence symbol 1 . second sentence replace sentence symbol 2
@in(x(1),{1,2})
@in(x(2),{1,2})
or word unchange
@or(in(x(1),{1,2}),in(x(2),{1,2}))
in this example . logic sentence no always be yes
so you cannot prove this result by next basic rule`],
    ['a4', 'replace sentence symbol', `first write always be yes de logic sentence
second write 1 or more sentence by number de enlarge de sequence
write from sentence 1 to sentence symbol de most number de sentence
if sentence symbol de most number equal 3
then write first sentence . second sentence and third sentence
first sentence replace sentence symbol 1
second sentence replace sentence symbol 2
third sentence replace sentence symbol 3
same sentence must replace same symbol in all position
same sentence can replace different symbol
game test logic sentence whether always be yes
if this be yes . then game write new sentence
@axiom4(or(p(1),not(p(1))),in(x(1),{1}))
@or(in(x(1),{1}),not(in(x(1),{1})))`],
    ['p', 'now try prove by basic rule 4'],
    ['q', 1],
    ['q', 2],
    ['q', 3],
    ['p', `some logic sentence no always be yes
plural me how prove more sentence
see sentence with if word and then word
if first clause be yes and second clause be no . then this sentence be no
so if this sentence be yes and first clause be yes . then second clause be yes`],
    ['r51', 'if and then', `first choose 1 wordline
second choose 1 wordline with if first clause then second clause
if first clause and you first choose de sentence be same
then game write second clause
you cannot swap this pair choose de wordline
example . first and second wordline
@in(1,{1})
@imp(in(1,{1}),or(in(1,{1}),in(2,{2})))
@rule5.1(1,2)
@or(in(1,{1}),in(2,{2}))`],
    ['q', 4],
    ['q', 5],
    ['q', 6],
    ['p', 'recall rule 3 . 1\nnow you also can end if by no word'],
    ['r52', 'end if by no word', `first choose last no end de if de first wordline
second choose 1 wordline
third choose 1 wordline
in third choose de wordline . first word must be no word
this no word de clause must be second choose de wordline de sentence
you cannot swap second and third
game end this if
game first write no word . second write this if de first sentence
out word benot no word and in word
so out word cannot replace no word and in word in this rule
example
@assumption(not(in(1,{1})))
@axiom3(1,{1})
@rule5.2(1,2,1)
@not(not(in(1,{1})))`],
    ['q', 7],
    ['q', 8],
    ['q', 9],
    ['q', 10],
    ['q', 11],
    ['p', `player can win and player cannot win be pair sentence
dot be in group and dot be out group also be pair sentence
if dot be out group . then dot be in group de sentence be no
now plural me can write this by no word`],
    ['r53', 'out word and no word', `choose 1 wordline with dot be out group de sentence
game change out word into in word
game first write no word . second write this new sentence
dot and group unchange
example . first wordline
@out(x(1),{1,2})
@rule5.3(1)
@not(in(x(1),{1,2}))
you cannot use this rule for change no word with in word into out word`],
    ['q', 12],
    ['p', 'recall this chapter de first stage\nin riddle 13 and riddle 14 . prove this by rule\nplayer cannot win ifthen first sentence be no and second sentence be no and third sentence be no'],
    ['q', 13],
    ['q', 14],
    ['p', `recall chapter 4
@beatable([{0-L(0)-w},<>])
@out(3,{1,2,4})
first sentence be no . second sentence be yes
@in(x(1),{1,2})
if x equal 1 . then this sentence be yes
if x equal 3 . then this sentence be no
you whether can write sentence without early choose x`],
    ['p', `@exist(x(1),in(x(1),{1,2}))
@any(x(1),in(x(1),{1,2}))
first sentence mean some x be in group
if x equal 1 . then x be in group . so first sentence be yes
second sentence mean each x be in group
if x equal 3 . then x be out group . so second sentence be no
in 1 . 2 and 3 de group
some morethan 1 mean 1 morethan 1 or 2 morethan 1 or 3 morethan 1
each morethan 0 mean 1 morethan 0 and 2 morethan 0 and 3 morethan 0
in this game . x can be each constant
startpoint . each positive integer and endpoint be constant`],
    ['def', 'each and some', `first click each word or some word . second write 1 variable . third write 1 sentence
in this game . each x and some x be x de mark ness
x be variable 1 . y be variable 2
you can mark other variable by same method
variable de number be positive integer
example . click each . click x . click or . write 2 clause
@any(x(1),or(in(x(1),{1,2}),out(x(1),{1,2})))
in this example . game write or ness by after each x
other example . click some . click x . click and . write 2 clause
@exist(x(1),and(in(x(1),{1,2}),out(x(1),{2})))
in this example . game write and ness by after some x`],
    ['def', 'sentence with mark ness', `start by 4 type de sentence from chapter 4
you can connect sentence by or word . and word . if word and then word
you also can first write no word . second write 1 sentence
now you also can first write 1 mark ness . second write 1 sentence
this new sentence also can have other mark ness
you must write each sentence by this method`],
    ['def', 'variable de clause', `each x or some x de nextword sentence be this mark ness de clause
@and(any(x(2),in(x(1),{x(2)})),any(x(2),in(x(2),{3})))
first each y de clause
@in(x(1),{x(2)})
second each y de clause
@in(x(2),{3})
same variable de 2 mark ness can have different clause`],
    ['def', 'copy variable de clause', `click each or some for copy sentence with this mark ness
if 5 th wordline be this
@any(x(1),in(x(1),{1,2}))
then click in word for copy this clause
@in(x(1),{1,2})
you also can copy clause in question or in other clause`],
    ['p', `@any(x(1),or(unbeatable([{0--1,w--x(1)},<>]),in(x(1),{0,1})))
@any(x(2),or(unbeatable([{0--1,w--x(2)},<>]),in(x(2),{0,1})))
in first sentence . if x be startpoint or x equal 1 . then x be in startpoint and 1 de group
otherwise pair sequence be without same dot . player cannot win
so first sentence be yes
you whether must prove second sentence by other method
in second sentence . y replace x in mark ness and in this mark ness de clause
pair sentence de mean ness be same`],
    ['p', `@any(x(1),imp(in(x(1),{x(2)}),any(x(3),beatable([{0--x(1),0--x(3),2--w},<>]))))
you must know which variable
each x mark x . each z mark z
but y be without mark ness
if x and y be different dot . then first clause be no
if x and y be same dot and y equal 2 . then player can move from startpoint to 2 to endpoint
if x and y be same dot and y be endpoint . then player can move from startpoint to endpoint
if y be out 2 and endpoint de group . then choose same dot for x and y . choose startpoint for z
player cannot win
so this sentence be yes or no by y`],
    ['def', 'variable without mark ness', `see each x in sentence
if x be part in each x or some x . then this x have mark ness
if x be in each x de clause or some x de clause . then this x also have mark ness
otherwise this x be without mark ness
in same sentence . some x can have mark ness and some x can be without mark ness
same rule fit each other variable
@imp(in(x(3),{1}),any(x(3),unbeatable([{x(2)--x(3)},<>])))
y and first z be without mark ness
second z and third z have mark ness`],
    ['p', `you how prove sentence with each word
if you can prove sentence without choose x
then you whether can prove this sentence with each x
try this rule`],
    ['r54', 'each word', `choose 1 wordline . write 1 variable
game write each word and this variable
you choose de sentence be this mark ness de clause
in chapter 5 . you can choose each variable
this variable can be in sentence or out sentence
example . first wordline
@in(1,{1})
@rule5.4(1,x(1))
@any(x(1),in(1,{1}))`],
    ['q', 15],
    ['q', 16],
    ['q', 17],
    ['q', 18],
    ['p', `some x and each x have what relation
if each x be out group . then none be in group
if some x be in group . then each x be out group de sentence be no
if each x be out group de sentence be no . then some x be in group
so you can write some x by each x and no word`],
    ['r55', 'some and each', `first sentence start by some word and 1 variable
second sentence start by no word . each word . same variable and no word
in pair sentence . nextword clause be same
if you choose first sentence de wordline . then game write second sentence
if you choose second sentence de wordline . then game write first sentence
example . first wordline
@exist(x(1),in(x(1),{5}))
@rule5.5(1)
@not(any(x(1),not(in(x(1),{5}))))`],
    ['q', 19],
    ['q', 20],
    ['p', `if you prove first sentence . then you can prove each next sentence
@any(x(1),in(x(1),{x(1)}))
@in(1,{1})
@in(5,{5})
@in(w,{w})
@in(x(3),{x(3)})
1 . 5 . endpoint or z replace x in each x de clause
first see 2 more example`],
    ['p', `first example . x have 2 mark ness
@any(x(1),imp(in(x(1),{1}),any(x(1),in(1,{x(1)}))))
erase first each x
in remain de sentence . 3 replace each x without mark ness
@imp(in(3,{1}),any(x(1),in(1,{x(1)})))
last x be in second each x de clause
so you cannot change last x`],
    ['p', `second example . y replace x
@any(x(1),not(any(x(2),in(x(1),{x(2)}))))
this sentence be yes
if x be startpoint . then choose 1 for y . otherwise choose startpoint for y
so x and y can be different dot
erase each x . if y replace x . then result be next sentence
@not(any(x(2),in(x(2),{x(2)})))
this sentence be no
because x be in each y de clause . so replace x de y have mark ness
but after erase each x . x be without mark ness
you cannot change variable by this method`],
    ['r56', 'choose dot', `first choose 1 wordline . this wordline de sentence start by each word and 1 variable
second write 1 dot
example . variable be x
erase first each x
in remain de clause . find each x without mark ness
if you choose de dot be constant . then this dot can replace x
if you choose de dot be variable y . then see each y de clause and some y de clause
if some x without mark ness be in each y de clause or some y de clause . then you cannot choose y
otherwise y can replace x
you choose de dot replace all x without mark ness in remain de clause
other word unchange
example . first wordline
@any(x(1),in(x(1),{x(1)}))
@rule5.6(1,5)
@in(5,{5})`],
    ['q', 21],
    ['q', 22],
    ['p', 'if you learn calculus . then you likely know sentence with each x and some y\nnext riddle have this type de sentence'],
    ['q', 23],
    ['p', `in this game . you prove sentence by basic rule and rule
you whether think each you can prove de sentence be yes
plural me hope this be yes
if stage have 0 sequence . then player cannot move from startpoint to endpoint
so player can win in this stage be no
you whether can prove player can win in this stage
if you can . then in you can prove de sentence de group . some be no
now try by self`],
    ['q', 24],
    ['p', 'nextword help you prove riddle 24\nif you want prove by self . ignore nextword'],
    ['hint', 'help you prove riddle 24', `if x be without mark ness in if de first sentence
then while you no end this if . x be 1 constant
you unknow this constant be which dot . but you cannot change this constant
if you use rule 5 . 4 for write each x . then you can prove sentence
but this sentence can be no`]
  ]
}
