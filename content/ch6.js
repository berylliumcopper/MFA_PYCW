globalThis.BOOK[6] = {
  title: 'recall and modify rule',
  blocks: [
    ['p', `in chapter 5 de last riddle . you can prove this sentence
@beatable([{},<>])
in this stage . player cannot move from startpoint to endpoint
so this sentence be no
you prove this sentence by which rule
plural me must modify this rule
first see 1 example
@in(x(1),{x(1)})`],
    ['p', `if riddle no give sentence and you end all if
then in this prove ness . you can change x into new variable
in each wordline . new variable replace x
this also be prove ness
so x can be each constant
@any(x(1),in(x(1),{x(1)}))
in this example . you can use rule 5 . 4`],
    ['p', `if you start if and no end this if
then you whether can use rule 5 . 4 for write each x
see this if de first sentence
@in(x(1),{1})
if x equal 1 . then this sentence be yes
@any(x(1),in(x(1),{1}))
this sentence be no . because 2 be out 1 de group
if you change x . then this if de first sentence also change
riddle give de sentence also can change by x
so plural me must see x whether have mark ness`],
    ['r54', 'modify rule', `choose 1 wordline . write 1 variable
example . you choose x
first see each riddle give de sentence
second see each no end de if de first sentence
in all this sentence . find x without mark ness
if some x be without mark ness . then you cannot use this rule for x
otherwise you can use this rule for x
if all this sentence be without x . then you also can use this rule for x
game write each word and x
you choose de sentence be each x de clause
example . first wordline
@in(1,{1})
@rule5.4(1,x(1))
@any(x(1),in(1,{1}))`],
    ['p', `again prove chapter 5 de riddle 21 . 22 and 23
if you early use de method fit new rule . then try same method
otherwise try other method`],
    ['q', 1],
    ['q', 2],
    ['q', 3],
    ['p', 'in riddle 3 . out word replace in word\nyou whether can also prove this sentence'],
    ['q', 4],
    ['p', `in riddle 3 . if you first choose x . then you can choose same dot for y
now swap each x and some y
if you first choose 1 y . then each x and this y whether be same dot
if you change mark ness de sequence . then yes can change into no`],
    ['q', 5],
    ['p', `in chapter 5 . from riddle 15 to riddle 23
if you can prove 1 sentence by chapter 5 de rule
then you also can prove this sentence after modify rule 5 . 4
if you want . try by self`],
    ['p', `you common use which rule
me guess rule 1 . 1
if player can win . then player also can win in stage with 1 more sequence
without rule 1 . 1 . you whether can prove same sentence
first recall chapter 1 de riddle 4`],
    ['q', 6, 'you cannot use rule 1 . 1'],
    ['p', 'second recall chapter 2 de riddle 4'],
    ['q', 7, 'you cannot use rule 1 . 1'],
    ['p', 'third see 2 sequence without same dot'],
    ['q', 8, 'you cannot use rule 1 . 1'],
    ['p', `you also common use basic rule 3
without basic rule 3 . you can prove same sentence by other rule
try chapter 4 de first and second riddle`],
    ['q', 9, 'you cannot use basic rule 3'],
    ['q', 10, 'you cannot use basic rule 3'],
    ['p', `in math . prove ness must fit logic de rule
prove ness with many wordline also can fit rule
so in other riddle . wordline de amount be without limit
but in next riddle . me want try 1 limit
recall chapter 4 de riddle 12`],
    ['q', 11, 'wordline de amount no morethan 5\nfirst wordline be riddle give de sentence\nnew wordline de amount no morethan 4'],
    ['p', `recall chapter 3 de last riddle
in stage with single key . you how prove player cannot win
if you know 1 method for move from startpoint to endpoint . then you know player can win
but if you want prove player cannot win . then you must know player can move from startpoint to endpoint de method inexist
in stage without variable . computer can test player whether can win`],
    ['p', `this test whether always end
first write data for player and stage
player be on startpoint or on 1 dot in sequence
each key be on 1 dot . be in hand or early disappear
each lock early reverse picklock or no reverse picklock
player de position . key and lock de data be 1 group
dot de amount . key de amount and lock de amount be limited
so different data group de amount also be limited`],
    ['p', `in first group . player be on startpoint
mark first group by 1
choose 1 group with mark ness 1
in this group . player can do which action
move from 1 dot to next dot by 1 line . take 1 key or picklock 1 lock
test each player can do de action
if result be group without mark ness . then mark result by 1
after test all action . change you choose de group de mark ness from 1 to 2`],
    ['p', `if group with mark ness 1 exist . then again this action
after each round . group with mark ness 2 de amount enlarge by 1
because group de amount be limited . so test end after limited amount de round
player can change first group into each group with mark ness by do action
if player can change first group into other group . then this group also have mark ness
if in some group with mark ness . player be on endpoint . then player can win
otherwise player cannot win
this test can be difficult . but this test always end`],
    ['a5', 'test stage', `write 1 stage
each sequence and item func must be without variable
computer test player whether can move from startpoint to endpoint
if player can win . then game write player can win de sentence
otherwise game write player cannot win de sentence
@axiom5([{0-L(1)-w},<0~{K(1)}>])
@beatable([{0-L(1)-w},<0~{K(1)}>])`],
    ['p', `from chapter 1 to chapter 3 . each stage be without variable
by basic rule 5 . you can know player whether can win by 1 wordline
so in this game . you now unlock basic rule 5
now again see chapter 3 de last riddle`],
    ['q', 12],
    ['p', `if stage have variable . then you cannot use basic rule 5
but if 1 dot be out each sequence . then item on this dot no help player
you can change item func on this dot into empty group
first prove this dot be out each sequence`],
    ['r61', 'item func', `first choose player can win or player cannot win de wordline
all dot in this stage de sequence be 1 group
same dot be 1 part in this group
recall rule 4 . 4 . now group can be different
if startpoint be out each sequence . then startpoint be out group
if endpoint be out each sequence . then endpoint be out group
if dot with item be out each sequence . then this dot be out group
second choose dot be out this group de wordline
in new stage . item func on this dot be empty group
item func on each other dot unchange . each sequence unchange
if player can win in first stage . then player can win in new stage
if player cannot win in first stage . then player cannot win in new stage
example . first and second wordline
@beatable([{0--w},<2~{K(1)}>])
@out(2,{0,w})
@rule6.1(1,2)
@beatable([{0--w},<>])`],
    ['p', 'now try last 2 riddle with variable and key'],
    ['q', 13],
    ['q', 14],
    ['p', `this be last riddle
me thank you for play
from first wordline to last prove ness . me hope you take fun ness`]
  ]
}
