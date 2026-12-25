globalThis.BOOK[6] = {
  title: 'recall and modify rule',
  blocks: [
    ['p', `in 5 th chapter de last riddle . you can prove this sentence
@beatable([{},<>])
in this stage . player cannot move from startpoint to endpoint
so this sentence be no
you prove this sentence by which rule
we must modify which rule
first see 1 example
@in(x(1),{x(1)})`],
    ['p', `if riddle give 0 sentence and you end all if
then you can choose 1 new variable
example . if each wordline be without y . then choose y
in each wordline . y replace x
in last wordline . y be in y de group
this also be prove ness
so in first sentence . you can choose each constant for x
@any(x(1),in(x(1),{x(1)}))
in this example . you can use rule 5 . 4`],
    ['p', `if you start if and no end this if
then you whether can use rule 5 . 4 for write each x
see this if de first sentence
@in(x(1),{1})
if x equal 1 . then this sentence be yes
@any(x(1),in(x(1),{1}))
this sentence be no . because 2 be out 1 de group
if you change x into y . then this if de first sentence also change
if x be without mark ness in riddle give de sentence . then this sentence also can change
so we must test x whether be without mark ness`],
    ['r54', 'modify rule', `choose 1 wordline . write 1 variable
example . you choose x
first see each riddle give de sentence
second . in each you no end de if . see this if de first sentence
in this pair type de sentence . see each x word
if 1 or more x word be without mark ness . then you cannot use this rule for x
otherwise you can use this rule for x
if each sentence be without x . then you also can use this rule for x
game write each word and x
you choose de sentence be each x de clause
example . first wordline
@in(1,{1})
@rule5.4(1,x(1))
@any(x(1),in(1,{1}))`],
    ['p', `again prove 5 th chapter de 21 th . 22 th and 23 th riddle
if you early use de method fit new rule . then try same method
otherwise try other method`],
    ['q', 1],
    ['q', 2],
    ['q', 3],
    ['p', 'in third riddle de sentence . out word replace in word\nyou whether can prove this new sentence'],
    ['q', 4],
    ['p', `in third riddle . if you first choose 1 dot for x . then you can choose same dot for y
now swap each x and some y
if you first choose 1 dot for y . then each x whether be in this y de group
if you swap 2 mark ness . then yes can change into no
in next riddle . prove this by no word`],
    ['q', 5],
    ['p', `in 5 th chapter . from 15 th riddle to 23 th riddle
if you can prove 1 riddle de sentence by 5 th chapter de rule
then you also can prove this sentence after modify rule 5 . 4
you can try by self`],
    ['p', `you most common use which rule
me guess rule 1 . 1
if player can win . then player also can win in stage with 1 more sequence and same item func
without rule 1 . 1 . you whether can prove same sentence
first recall first chapter de 4 th riddle`],
    ['q', 6, 'you cannot use rule 1 . 1'],
    ['p', 'second recall second chapter de 4 th riddle'],
    ['q', 7, 'you cannot use rule 1 . 1'],
    ['p', 'third . see this pair sequence without same dot'],
    ['q', 8, 'you cannot use rule 1 . 1'],
    ['p', `you also common use basic rule 3
without basic rule 3 . you can prove same sentence by other rule
try 4 th chapter de first and second riddle`],
    ['q', 9, 'you cannot use basic rule 3'],
    ['q', 10, 'you cannot use basic rule 3'],
    ['p', `in math . prove ness must fit logic de rule
prove ness with many wordline also can fit rule
so in other riddle . wordline de amount be unlimit
but in next riddle . wordline de amount must no morethan 5
recall 4 th chapter de 12 th riddle`],
    ['q', 11, 'wordline de amount no morethan 5\nfirst wordline be riddle give de sentence\nnew wordline de amount no morethan 4'],
    ['p', `recall third chapter de last riddle
in stage with single key . you prove player cannot win by how
if you know 1 method for move from startpoint to endpoint . then you know player can win
but if you want prove player cannot win . then you must prove this type de method inexist
this be more difficult
in stage without variable . computer can test player whether can win
but computer whether always can end this action`],
    ['p', `first see player de position
player be on startpoint or on 1 dot in sequence
second see each key
key be on dot or in player de hand
after picklock by single key . this key disappear
third see each lock
after picklock . line be without this lock
player de position . each key and each lock de data join into 1 group
in stage . dot de amount . key de amount and lock de amount be limited
so different data group de amount also be limited`],
    ['p', `in first data group . player be on startpoint
player de hand be without key . each lock be on line
mark first group by 1
choose 1 group with mark ness 1
by this group de data . player can do which action
move from 1 dot to next dot by 1 line . take 1 key or picklock 1 lock
test each player can do de action
after 1 action . write new data group
if this group be without mark ness . then mark this group by 1
after test all action . change you choose de group de mark ness from 1 to 2`],
    ['p', `if group with mark ness 1 exist . then choose 1 group with mark ness 1 and again test
if group with mark ness 1 inexist . then end
if you change 1 into 2 . then group with mark ness 2 de amount enlarge by 1
because data group de amount be limited . so computer always can end this action
from first group . player can change data into each group with mark ness
if player can change data into 1 group by 1 or more action . then this group also have mark ness
in each group with mark ness . see player de position
if in some group with mark ness . player be on endpoint . then player can win
otherwise player cannot win
computer can use big timeperiod for test . but this method always give result`],
    ['a5', 'test stage', `write 1 stage
each sequence and item func must be without variable
computer test player whether can move from startpoint to endpoint
if player can win . then game write player can win de sentence
otherwise game write player cannot win de sentence
@axiom5([{0-L(1)-w},<0~{K(1)}>])
@beatable([{0-L(1)-w},<0~{K(1)}>])`],
    ['p', `from first chapter to third chapter . each stage be without variable
by basic rule 5 . you can prove player can win or player cannot win by 1 wordline
so in this game . you now unlock basic rule 5
again see third chapter de last riddle`],
    ['q', 12],
    ['p', `if stage have variable . then you cannot use basic rule 5
but if 1 dot be out each sequence . then item on this dot no help player
you can change item func on this dot into empty group
first prove this dot be out each sequence`],
    ['r61', 'item func', `first choose 1 wordline with player can win or player cannot win de sentence
in this stage . all dot in sequence join into 1 group
if same dot be in 2 or more position . then this dot also be 1 part in this group
recall rule 4 . 4 . this rule de group can be different
if startpoint be out each sequence . then startpoint be out group
if endpoint be out each sequence . then endpoint be out group
if dot with item be out each sequence . then this dot be out group
second choose 1 wordline with dot be out this group de sentence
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
me thank you for read this book`]
  ]
}
