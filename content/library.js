// Reference material and feedback outside the six chapters.
globalThis.LIB = {
 help:[
 ['book',`in book . left click number for choose chapter
click red square for start prove
click tutorial for see write method
click complete de amount for see wordline de amount`],
 ['write computer sentence',`you first choose 1 green rule
you second write each part in this rule
you third click answer
rule de down word be each part de type
if last part de word be dark . then you can write computer sentence without this part
click empty square for choose position
you choose de empty square de outline be bright
click prev for choose prev empty square . click next for choose next empty square
click tutorial for see rule and example`],
 ['dot and number',`click startpoint for write startpoint
click endpoint for write endpoint
you can also click positive integer
if lock de number or key de number be 0 . then click 0
num be number de word
56 be 2 num
57 be 3 num
for write 8 . first click 7 . second click 1
for write 2 number . 7 and 1
first click 7 . second click empty word . third click 1
click x . y . z or w for write variable
for write variable with number . first click variable . second click number`],
 ['sequence and item',`click sequence for start sequence
write dot from left to right
game write 1 empty word between 2 dot
if line have lock . then write lock and lock de number between 2 dot
click sequence for start next sequence
if stage have 0 sequence . then click empty
if dot have key . then write each key with number
after write all key on this dot . click on
click this dot
click first key in stage for copy item func
@[{0--1-L(0)-w,1--2},<2~{K(0),K*(1)}>]`],
 ['wordline',`click wordline de number for write this number
prev 1 mean last wordline
prev 2 mean last2 wordline
click number de down rule for see you write de computer sentence
click sequence for copy this sequence
if you want write sequence de number . then click sequence
if you want write line de number . then click line de right dot
click dot for copy dot
click group for copy group
click can win or cannot win for copy stage de sentence
click in or out for copy dot be in group or dot be out group de sentence`],
 ['replace dot',`in rule 4 . 3 . first choose 2 wordline
example . first wordline
@in(x(1),{x(2)})
second wordline
@beatable([{x(1)--x(1)}])
click replace for choose dot
if you click first x . then y replace first x
@beatable([{x(2)--x(1)}])
if you click this y . then x replace y
click write for copy new sentence
if you no click replace and click answer . then y replace all x
@beatable([{x(2)--x(2)}])`],
 ['dot group',`in this game . first click group . second write each dot in group
if group have 1 or more dot . then game write de before group
if group have 2 or more dot . then game write and word before last dot
click group . click 1
@{1}
click group . click 1 . click 2
@{1,2}
click group . click 1 . click 2 . click 3
@{1,2,3}
if group have 0 dot . then first click group . second click empty
@{}
for write sentence . first click in or out
game write be in or be out between 2 empty square
first square be for dot . second square be for group
example . click in . click x . click group . click 1 . click 2
@in(x(1),{1,2})
click in . click x . click group . click startpoint . click endpoint
@in(x(1),{0,w})
click out . click y . click group . click empty
@out(x(2),{})`,'group'],
 ['sentence',`in this example . x and y be sentence
for no x . first click no . second write x
@not(in(1,{1,2}))
1 be number in 1 and 2 de group
so this sentence be no
for x or y . first click or . second write x . third write y
@or(in(1,{1}),out(2,{1}))
for x and y . first click and . second write x . third write y
@and(in(1,{1}),out(2,{1}))
for if x then y . first click if . game write then word for you
second write x . third write y
@imp(out(2,{1}),not(in(2,{1})))
you can first click second empty square for write y
click green if for start if
@assumption(in(x(1),{1,2}))`],
 ['clause',`in this game . if x or y be clause in other sentence
then game write or ness by x or y
if x and y be clause in other sentence
then game write and ness by x and y
game write ness by for you
example . click no . click or . write 2 clause
@not(or(in(1,{1}),out(1,{1})))
in riddle or wordline . click no for copy this sentence
click or for copy this clause
@or(in(1,{1}),out(1,{1}))
for copy x and y . click connect pair clause de and word
for copy if x then y . click if word
for copy sentence with each or some . click each or some`],
 ['logic sentence',`in basic rule 4 . you first write logic sentence
in this logic sentence . each sentence have number
you second write each sentence from 1 to most number
@axiom4(or(p(1),not(p(1))),in(x(1),{1}))
for write sentence symbol 1 . click sentence . click 1
example . first click and
click or . write sentence 1 . write sentence 2
click or . write sentence 3 . write sentence 4
@and(or(p(1),p(2)),or(p(3),p(4)))
if each sentence symbol be no . then this logic sentence be no
so this logic sentence no fit basic rule 4`,'logic'],
 ['each and some',`for write each or some . first click this word
second write variable . third write clause
@any(x(1),exist(x(2),in(x(1),{x(2)})))
example . click each . click x . click and . write 2 clause
@any(x(1),and(in(x(1),{1,2}),out(x(1),{3})))
in each x de clause . game write and ness by
question mean this riddle de sentence
wordline 1 mean first wordline de sentence
you can also click clause in question for copy clause
clause 1 mean next sentence de first clause
clause 2 mean next sentence de second clause
@operand(and(in(1,{1}),out(2,{1})),2)
@out(2,{1})
variable de clause mean each or some connect de clause
@scope(any(x(1),in(x(1),{x(1)})))
@in(x(1),{x(1)})`],
 ['modify',`in write window . click empty square for write in this square
click connect 2 clause de word for choose this sentence
for dot be in group or dot be out group . click in or out for choose this sentence
click erase . 1 empty square replace you choose de sentence
click anti for anti prev modify ness
you also can change word without erase
example . choose and word . click or . pair clause unchange
choose and word . click no . game write no word and 1 new empty square
while you write other word
click word for choose word
if you click new word . then new word replace you choose de word
again click you choose de word for write on this word de left
click space for continue write
click empty word for write empty
click new wordline for start new wordline
click erase for erase last word
click destroy for erase all word
click erase wordline for erase last wordline in prove ness
click again for again write this wordline
you cannot erase riddle give de sentence
click leave for read book
computer store you de prove ness`]
 ],
 concepts:[
 ['group',`1 . 2 and 3 de group be 1 . 3 and 2 de group
in this game . 1 . 1 and 2 de dot group be 1 and 2 de dot group
if group have 0 dot . then group de amount be 0
@in(1,{1,2,3})
@out(4,{1,2,3})
if first group be 1 . 3 and 5
second group be 2 and 3
then 3 be number in first group and in second group
1 . 2 . 3 and 5 be number in first group or in second group
1 and 5 be number in first group and out second group`],
 ['sequence de group and item de group',`in this game . stage can have 2 same sequence
dot can have 2 same key
@<2~{K(1),K(1),K(2)}>
on 2 . key de amount be 3
erase 1 key 1
@<2~{K(1),K(2)}>
now key de amount be 2
erase key 2
@<2~{K(1)}>
now key de amount be 1
key 2 inexist
key de amount no lessthan 0`],
 ['item func',`in arithmetic . func be equation with variable
in func . y equal x plus 1
if x equal 1 then y equal 2
if x equal 3 then y equal 4
in this game . item func be from dot to item de group
each dot have 1 item de group
2 different dot can have same item de group
@<1~{K(3)},2~{K(3)}>
if dot have 0 item . then this group de amount be 0`],
 ['if and then',`in this game . sentence 1 be x . sentence 2 be y
first clause be x . second clause be y
@imp(p(1),p(2))
if x be yes and y be yes . then this sentence be yes
if x be yes and y be no . then this sentence be no
if x be no and y be yes . then this sentence be yes
if x be no and y be no . then this sentence be yes
example . 1 morethan 2 be no . 3 morethan 4 be no
in this game . if 1 morethan 2 then 3 morethan 4
this sentence be yes`],
 ['ifthen',`x ifthen y mean if x then y and if y then x
if x morethan 1 then x morethan 0
if x equal half . then x morethan 0 be yes . x morethan 1 be no
if half morethan 0 then half morethan 1
this sentence be no
in realnum
x exponent2 lessthan 4 ifthen x morethan negative 2 and x lessthan 2`]
 ],
 end:[
 ['book for learn logic',`first book . logic for math scientist
terran modify this book . 1988
second book . logic . third variant . 2014
third book . math . picture and art
terran translate this book . 1997
plural me learn logic by this 3 book`],
 ['game creator',`real strong create this logic game
plural person help create this game
some draw picture . some write computer sentence . some test game
game creator take idea from teacher and other logic game
artless game create message from mankind
me thank all helper and tester`],
 ['thank you',`from startpoint to endpoint
from first sentence to prove ness
me thank you for play
me hope you take fun ness by play`]
 ],
 errors:{
 syntax:'you write de sentence no fit this rule',unavailable:'you cannot use this rule in this riddle',
 limit:'amount morethan limit',reference:'this wordline inexist',scope:'after end if . you cannot use this wordline',
 assumption:'choose last no end de if de first wordline',type:'you cannot use this type de sentence',index:'this number be out group',
 chain:'this sequence no fit this rule',key:'key or lock no fit this rule',variable:'you cannot use this variable',
 mismatch:'you choose de wordline no fit this rule',contradiction:'this pair sentence no fit this rule',
 substitution:'new dot cannot replace this dot',free:'you cannot use this variable in this rule',
 tautology:'this logic sentence can be no',data:'computer cannot store or read this data'
 }
};
