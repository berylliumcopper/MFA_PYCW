globalThis.BOOK[5] = {
  title: 'logic . each and some',
  blocks: [
    ['p', `from first chapter to 4 th chapter . you can write 4 type de sentence
player can win
player cannot win
dot be in group
dot be out group
we connect plural sentence into 1 sentence by how
first see this stage
@beatable([{0--x(1),x(2)--w},<>])
you whether can write 1 sentence with x and y
if this sentence be yes . then player can win
if player can win . then this sentence be yes`],
    ['p', `first sentence
@in(x(1),{x(2)})
if x and y be same dot . then player can move from startpoint to x and from y to endpoint
but if x be endpoint and y be startpoint . then player also can win
in this example . x and y be different dot . first sentence be no
so if first sentence be yes . then player can win
but if player can win . then first sentence can be no`],
    ['hint', 'if and then', `if first sentence be yes . then second sentence be yes
this mean if second sentence be no . then first sentence be no
if second sentence be yes . then first sentence can be yes or no
now see this pair sentence
if first sentence be yes then second sentence be yes
if second sentence be yes then first sentence be yes
this pair sentence mean first sentence be yes ifthen second sentence be yes`],
    ['p', `second sentence
@in(x(1),{w})
third sentence
@in(x(2),{0})
if second sentence be yes . then player can win by first sequence
if third sentence be yes . then player can win by second sequence
if x equal 1 and y equal 1 . then second and third sentence be no
but player can move from startpoint to 1 and from 1 to endpoint
you whether can connect all 3 sentence into 1 sentence`],
    ['p', `if player can win by first sequence without second sequence . then x be endpoint
if player can win by second sequence without first sequence . then y be startpoint
if player can win but cannot win by single sequence . then x and y be same dot
in first 3 sentence de group
if player can win . then some be yes
if some be yes . then player can win
so player can win ifthen some be yes
in 4 th chapter . you cannot write this by 1 sentence
now me explain 4 method for write new sentence`],
    ['p', `first method . connect 2 sentence by or word
in x and y de group . if some be yes . then x or y be yes
if x be yes and y be yes . then x or y be yes
if x be no and y be no . then x or y be no
4 morethan 3 or 4 equal 3 be yes
1 plus 1 equal 2 or 1 plus 1 equal 2 be yes
0 equal 1 or 1 equal 2 be no
for connect 3 sentence . first connect first and second sentence by or word
second connect this new sentence and third sentence by or word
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
recall third chapter
this sentence be yes ifthen first clause be no or second clause be yes
this sentence be no ifthen first clause be yes and second clause be no
if 0 equal 1 then 1 equal 2 . this sentence be yes
if 0 equal 1 then 1 equal 1 . this sentence be yes
if 1 equal 1 then 2 equal 2 . this sentence be yes
if 1 plus 1 equal 2 then 1 plus 1 equal 3 . this sentence be no`],
    ['p', `4 th method . first write no word . second write 1 sentence
if x be yes . then no x be no
if x be no . then no x be yes
first example . x be 0 equal 1
x be no . so no x be yes
second example . x be 1 plus 1 equal 2
x be yes . so no x be no`],
    ['def', 'sentence', `recall 4 th chapter de 4 type de sentence
if x and y be sentence . then x or y be sentence . x and y be sentence
connect x and y by if word and then word . result also be sentence
if x be sentence . then no x also be sentence
you can again connect new sentence by same method
so sentence de word de amount be unlimit
you must write each sentence by this method or by 4 th chapter de method`],
    ['def', 'write computer sentence', `in this example . x and y be sentence
for x or y . first click or . game write or word between 2 empty square
second write x . third write y
@or(in(1,{1}),out(1,{1}))
for x and y . first click and . second write x . third write y
@and(in(1,{1}),in(2,{2}))
for if x then y . first click if . game write then word
second write x . third write y
@imp(in(1,{1}),not(out(1,{1})))
for no x . first click no word . second write x
@not(in(1,{2}))
click empty square for write in this square
if you choose 1 square . then this square de outline be bright
you also can first write y in second square . second write x in first square
if computer sentence de first word be if . then you start if
in sentence with if word and then word . then word be between first and second clause`],
    ['def', 'sentence de clause', `recall arithmetic clause with by
4 minus plusness by 2 plus 1 equal 4 minus 3 equal 1
in this game . if x or y be other sentence de clause
then game write or ness by x or y
you also first click or . second write x . third write y
example . click no . click or . write first clause . write second clause
@not(or(in(1,{1}),out(1,{1})))
if x and y be other sentence de clause
then game write and ness by x and y
in next example . first click if
in then word de left square . click and . write 2 clause
in then word de right square . write last clause
@imp(and(in(1,{1}),in(2,{2})),in(1,{1,2}))
if x then y
in other sentence . this clause de write method unchange`],
    ['p', `in write window . click connect 2 clause de word for choose this sentence
click erase . 1 empty square replace this sentence
you can write other sentence in this square
click anti for anti prev modify ness
if you choose and word . then click or
or word replace and word . pair clause unchange
in riddle or wordline . click connect 2 clause de word for copy this sentence
for copy x or y . click or word
for copy x and y . click and word
for copy if x then y . click if word
in dot group . and word connect dot
for copy group . click group word
example . 6 th wordline
@not(not(in(x(2),{1,2})))
click in word for copy this clause
@in(x(2),{1,2})
other example . third wordline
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
me unknow x whether be yes . me also unknow y whether be yes
so me unknow x or y whether be yes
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
    ['def', 'logic sentence', `sentence word with 1 positive integer be sentence symbol
each sentence symbol be logic sentence
if x and y be logic sentence
then x or y be logic sentence
x and y be logic sentence
connect x and y by if word and then word . result also be logic sentence
no x be logic sentence
you must write each logic sentence by this method
@and(p(1),imp(p(2),p(3)))
@imp(or(p(1),p(2)),p(1))
in logic sentence . you can write sentence symbol
you cannot write dot or stage`],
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
func on each symbol equal you choose de number
if same symbol be in 2 position . then you must choose same number
func on each logic sentence equal 1 or 0
in next 4 rule . x and y be logic sentence
first . connect x and y by and word
func on this sentence equal 1 ifthen func on x equal 1 and func on y equal 1
second . connect x and y by or word
func on this sentence equal 0 ifthen func on x equal 0 and func on y equal 0
third . connect x and y by if word and then word
func on this sentence equal 0 ifthen func on x equal 1 and func on y equal 0
4 th . first write no word . second write x
func on this sentence equal 1 ifthen func on x equal 0
you can calculate func on 1 logic sentence by func on each symbol in this sentence
example . if this logic sentence be without sentence 3
then you can change func on sentence 3 . result unchange`],
    ['def', 'always be yes de logic sentence', `ifall you choose 1 or 0 for each symbol
thenall func on this logic sentence equal 1
this mean this logic sentence always be yes
@or(p(1),not(p(1)))
@not(and(p(1),not(p(1))))
@imp(not(and(p(1),p(2))),or(not(p(1)),not(p(2))))
@imp(imp(p(1),imp(p(2),p(3))),imp(imp(p(1),p(2)),imp(p(1),p(3))))
try by self . result never equal 0`],
    ['p', `you cannot prove logic sentence with sentence symbol in this game
you change logic sentence into sentence with dot or stage by how
@or(p(1),p(2))
see this pair sentence
@in(x(1),{1,2})
@in(x(2),{1,2})
first sentence replace sentence symbol 1 . second sentence replace sentence symbol 2
or word unchange
@or(in(x(1),{1,2}),in(x(2),{1,2}))
in this example . logic sentence no always be yes
so you cannot prove this result by next basic rule`],
    ['a4', 'replace sentence symbol', `first write always be yes de logic sentence
second . see sentence symbol de number
in this number de group . find most number
third . write sentence by number de enlarge de sequence
sentence de amount no lessthan this most number
example . if most number equal 3 . then you can write 3 sentence
first sentence replace sentence symbol 1
second sentence replace sentence symbol 2
third sentence replace sentence symbol 3
in this example . if logic sentence be without sentence symbol 2 . then you also must write second sentence
in each position . same sentence must replace same symbol
same sentence can replace different symbol
game test logic sentence whether always be yes
if logic sentence always be yes . then game write new sentence
@axiom4(or(p(1),not(p(1))),in(x(1),{1}))
@or(in(x(1),{1}),not(in(x(1),{1})))`],
    ['p', 'now try prove by basic rule 4'],
    ['q', 1],
    ['q', 2],
    ['q', 3],
    ['p', `some logic sentence no always be yes
we prove more sentence by how
see sentence with if word and then word
if first clause be yes and second clause be no . then this sentence be no
so if this sentence be yes and first clause be yes . then second clause be yes`],
    ['r51', 'if and then', `first choose 1 wordline
second choose 1 wordline with if first clause then second clause
first clause must be you first choose de wordline de sentence
game write second clause
you cannot swap you first and second choose de wordline
example . first and second wordline
@in(1,{1})
@imp(in(1,{1}),or(in(1,{1}),in(2,{2})))
@rule5.1(1,2)
@or(in(1,{1}),in(2,{2}))`],
    ['q', 4],
    ['q', 5],
    ['q', 6],
    ['p', 'recall rule 3 . 1\nnow you also can end if by no word'],
    ['r52', 'end if by no word', `in all you no end de if . you first choose last if de first wordline
second choose 1 wordline
third choose 1 wordline
in you third choose de wordline . first word must be no word
no word de nextword clause must be you second choose de wordline de sentence
you cannot swap you second and third choose de wordline
game end this if
game first write no word . second write this if de first sentence
in this rule . x be out group cannot replace no x be in group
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
    ['p', `in same stage . if player cannot win . then player can win de sentence be no
in same dot group . if x be out group . then x be in group de sentence be no
we now can write this by no word`],
    ['r53', 'out word and no word', `choose 1 wordline with dot be out group de sentence
game change out word into in word
game first write no word . second write this new sentence
dot and group unchange
example . first wordline
@out(x(1),{1,2})
@rule5.3(1)
@not(in(x(1),{1,2}))
if you choose no x be in group . then you cannot use this rule for write x be out group`],
    ['q', 12],
    ['p', 'recall this chapter de first stage and first 3 sentence\nin 13 th and 14 th riddle . prove this by rule\nin first 3 sentence de group . player cannot win ifthen none be yes'],
    ['q', 13],
    ['q', 14],
    ['p', `recall 4 th chapter
@beatable([{0-L(0)-w},<>])
@out(3,{1,2,4})
first sentence be no . second sentence be yes
@in(x(1),{1,2})
if x equal 1 . then this sentence be yes
if x equal 3 . then this sentence be no
you whether can know sentence be yes or no without choose 1 constant for x`],
    ['p', `@exist(x(1),in(x(1),{1,2}))
@any(x(1),in(x(1),{1,2}))
first sentence mean some x be in group
if x equal 1 . then x be in group . so first sentence be yes
second sentence mean each x be in group
if x equal 3 . then x be out group . so second sentence be no
in 1 . 2 and 3 de group
if some morethan 1 . then 1 morethan 1 or 2 morethan 1 or 3 morethan 1
if each morethan 0 . then 1 morethan 0 and 2 morethan 0 and 3 morethan 0
but in this game . x can be startpoint . positive integer or endpoint
each x mean each constant . some x mean some constant`],
    ['def', 'each and some', `first click each word or some word . second write 1 variable . third write 1 sentence
in this game . each x and some x be x de mark ness
x be first variable . y be second variable
you can mark other variable by same method
variable de number be positive integer
example . click each . click x . click or . write 2 clause
@any(x(1),or(in(x(1),{1,2}),out(x(1),{1,2})))
in this example . each x de clause de first word be or . second word be ness . third word be by
other example . click some . click x . click and . write 2 clause
@exist(x(1),and(in(x(1),{1,2}),out(x(1),{2})))
in this example . some x de clause de first word be and . second word be ness . third word be by`],
    ['def', 'sentence with mark ness', `start by 4 th chapter de 4 type de sentence
you can connect sentence by or word . and word . if word and then word
you also can first write no word . second write 1 sentence
now you also can first write 1 mark ness . second write 1 sentence
this new sentence also can have other mark ness
you must write each sentence by this method`],
    ['def', 'variable de clause', `if you first write 1 mark ness and second write 1 sentence
then this sentence be this mark ness de clause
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
you also can copy clause in riddle or in other clause`],
    ['p', `@any(x(1),or(unbeatable([{0--1,w--x(1)},<>]),in(x(1),{0,1})))
@any(x(2),or(unbeatable([{0--1,w--x(2)},<>]),in(x(2),{0,1})))
in first sentence . if x be startpoint or x equal 1 . then x be in startpoint and 1 de group
otherwise pair sequence be without same dot . player cannot win
so first sentence be yes
you whether must again test second sentence
in second sentence . y replace x in mark ness and in this mark ness de clause
other word unchange
so pair sentence de mean ness be same . second sentence also be yes`],
    ['p', `@any(x(1),imp(in(x(1),{x(2)}),any(x(3),beatable([{0--x(1),0--x(3),2--w},<>]))))
for know this sentence be yes or no . you must choose constant for which variable
in this sentence . x and z have mark ness . y be without mark ness
if x and y be different dot . then first clause be no
if x and y be same dot and y equal 2 . then player can move from startpoint to 2 to endpoint
if x and y be same dot and y be endpoint . then player can move from startpoint to endpoint
if y be out 2 and endpoint de group . then choose same dot for x and y . choose startpoint for z
first clause be yes . but player cannot win . so second clause be no
so this sentence be yes ifthen y be in 2 and endpoint de group`],
    ['def', 'variable without mark ness', `in sentence . see each x word
if x word be part in each x or some x . then this x have mark ness
if x word be in each x de clause or some x de clause . then this x also have mark ness
otherwise this x be without mark ness
in same sentence . first x can be without mark ness and second x can have mark ness
if 1 or more x word be without mark ness . then x be without mark ness in this sentence
you can test other variable by same method
@imp(in(x(3),{1}),any(x(3),unbeatable([{x(2)--x(3)},<>])))
y and first z be without mark ness
second z and third z have mark ness`],
    ['p', `you prove sentence with each word by how
if you can prove sentence without choose 1 constant for x
then you whether can prove this sentence with each x
try this rule`],
    ['r54', 'each word', `choose 1 wordline . write 1 variable
game write each word and this variable
you choose de sentence be this mark ness de clause
in 5 th chapter . you can choose each variable
this variable can be in sentence or out sentence
example . first wordline
@in(1,{1})
@rule5.4(1,x(1))
@any(x(1),in(1,{1}))`],
    ['q', 15],
    ['q', 16],
    ['q', 17],
    ['q', 18],
    ['p', `some x and each x de relation be what
first sentence . some x be in group
second sentence . each x be out group
if first sentence be yes . then second sentence be no
if second sentence be no . then first sentence be yes
so some x be in group mean no each x no x be in group`],
    ['r55', 'some and each', `first sentence start by some word and 1 variable
second sentence start by no word . each word . same variable and no word
example . variable be x
in first sentence . some x de clause be 1 sentence
in second sentence . each x de clause start by no word
this no word de nextword clause must be first sentence de some x de clause
if you choose first sentence de wordline . then game write second sentence
if you choose second sentence de wordline . then game write first sentence
example . first wordline
@exist(x(1),in(x(1),{5}))
@rule5.5(1)
@not(any(x(1),not(in(x(1),{5}))))`],
    ['q', 19],
    ['q', 20],
    ['p', `if you prove first sentence . then you can prove next 4 sentence
@any(x(1),in(x(1),{x(1)}))
@in(1,{1})
@in(5,{5})
@in(w,{w})
@in(x(3),{x(3)})
in each x de clause . 1 . 5 . endpoint or z replace x
you can choose other dot for replace x
but first see next 2 example`],
    ['p', `first example . x have 2 mark ness
@any(x(1),imp(in(x(1),{1}),any(x(1),in(1,{x(1)}))))
erase first each x
in remain de sentence . 3 replace each x word without mark ness
@imp(in(3,{1}),any(x(1),in(1,{x(1)})))
last x be in second each x de clause
so you cannot change last x`],
    ['p', `second example . y replace x
@any(x(1),not(any(x(2),in(x(1),{x(2)}))))
this sentence be yes
if x be startpoint . then choose 1 for y . otherwise choose startpoint for y
x and you choose de y be different dot . so x be out y de group
so each y de sentence be no
erase each x . if y replace x . then result be next sentence
@not(any(x(2),in(x(2),{x(2)})))
this sentence be no
after erase each x . x be without mark ness
but x be in each y de clause
so if y replace x . then this new y have mark ness
you cannot change variable by this method`],
    ['r56', 'choose dot', `first choose 1 wordline . this wordline de sentence start by each word and 1 variable
second write 1 dot
example . variable be x
erase first each x
in remain de clause . find each x word without mark ness
if you choose de dot be constant . then this dot can replace x
if you choose de dot be variable y . then see each y de clause and some y de clause
if 1 or more x word without mark ness be in each y de clause or some y de clause . then you cannot choose y
otherwise y can replace x
you choose de dot replace each x word without mark ness in remain de clause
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
in stage . player move from startpoint to endpoint for win
if you can prove player can win . then player whether always can win
if you can prove player cannot win . then player whether always cannot win
we hope each you can prove de sentence be yes
if stage have 0 sequence . then player cannot move from startpoint to endpoint
so player can win in this stage be no
you whether can prove player can win in this stage
if you can . then in you can prove de sentence de group . some be no
now try by self`],
    ['q', 24],
    ['p', 'nextword help you prove 24 th riddle\nif you want prove by self . ignore nextword'],
    ['hint', 'help you prove 24 th riddle', `if x be without mark ness in this if de first sentence
then in this if . you must choose same constant for each x without mark ness
you unknow this constant be which dot . but in this if . this constant must unchange
if you use rule 5 . 4 for write each x . then you can prove sentence
but this sentence can be no`]
  ]
}
