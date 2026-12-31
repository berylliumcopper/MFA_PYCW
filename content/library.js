// Reference material and feedback outside the six chapters.
globalThis.LIB = {
 help:[
 ['book',`left click chapter de number for choose chapter
left click riddle de number for read riddle
left click red square for start prove
if you solve 1 riddle then this riddle de square change color
click tutorial for learn write method
click complete de amount for see you solve de riddle de amount`],
 ['write computer sentence',`you first click basic rule . rule or green if
you second write each part from left to right
you third click answer
example
@axiom1(0--1--w)
in green square . rule de down word be each part de type
if last part de word be dark . then you can write computer sentence without last part
click empty square for write in this square
if you choose 1 square . then this square de outline be bright
click next de left prev for choose prev empty square
click next for choose next empty square
while you prove . click tutorial for read rule and example`],
 ['dot and number',`click startpoint for write startpoint
click endpoint for write endpoint
you also can click positive integer
if lock de number or key de number be 0 . then click 0
num be number de word
56 be 2 num
57 be 3 num
first click 7 . second click 1
game write 8
first click 7 . second click empty word . third click 1
game write 2 number . 7 and 1
click x . y . z . w . x5 . x6 or x7 for write variable
you also can first click variable . second click number
example . click variable . click 7 . click 1
@x(8)`],
 ['sequence and item',`click sequence for start sequence
write dot from left to right
game write 1 empty word between 2 dot
if line have lock . then write lock and lock de number between 2 dot
click sequence for start next sequence
if stage have 0 sequence . then click empty
if dot have key . then first write each key with number
second click on . third write this dot
example . 2 have key 0 and single key 1
click key . click 0 . click single key . click 1 . click on . click 2
@<2~{K(0),K*(1)}>
@[{0--1-L(0)-w,1--2},<2~{K(0),K*(1)}>]
in this stage . click key 0 for copy item func`],
 ['wordline',`click wordline de number for write this number
click wordline de right prev . click 1
prev 1 mean last wordline
prev 2 mean last2 wordline
click number de down rule for see you write de computer sentence
in wordline or riddle . click sequence word for copy sequence
if you want write sequence de number . then click sequence word
if you want write line de number . then click line de right dot
click dot for copy dot . click group word for copy group
click can win or cannot win for copy this sentence
click in or out for copy this sentence
in basic rule 3 . click in or out for copy dot and group`],
 ['replace dot',`in rule 4 . 3 . first choose 2 wordline
example . first wordline
@in(x(1),{x(2)})
second wordline
@beatable([{x(1)--x(1)}])
click replace
if you click first x . then y replace first x
@beatable([{x(2)--x(1)}])
if you click this y . then x replace y
click write for copy new sentence
if you click answer without click replace . then y replace all x
@beatable([{x(2)--x(2)}])`],
 ['dot group',`first click group . second write each dot in group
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
click in . game write be in between 2 empty square
click out . game write be out between 2 empty square
write dot in left square . write group in right square
example . click in . click x . click group . click 1 . click 2
@in(x(1),{1,2})
click in . click x . click group . click startpoint . click endpoint
@in(x(1),{0,w})
click out . click y . click group . click empty
@out(x(2),{})`,'group'],
 ['sentence',`in next example . x and y be sentence
first click no . second write x
game write no x
@not(in(1,{1,2}))
1 be number in 1 and 2 de group
so this sentence be no
click or . game write or word between 2 empty square
write x in left square . write y in right square
@or(in(1,{1}),out(2,{1}))
click and . game write and word between 2 empty square
write x in left square . write y in right square
@and(in(1,{1}),out(2,{1}))
click if . game write if word and then word
write x in first square . write y in second square
@imp(out(2,{1}),not(in(2,{1})))
you also can first click right square for write y
second click left square for write x
click green if for start if
@assumption(in(x(1),{1,2}))`],
 ['clause',`in this game . if x or y be other sentence de clause
then game write or ness by x or y
if x and y be other sentence de clause
then game write and ness by x and y
example . click no . click or . write 2 clause
@not(or(in(1,{1}),out(1,{1})))
in riddle or wordline . click no word for copy this sentence
click or word for copy this clause
@or(in(1,{1}),out(1,{1}))
if and word connect 2 clause . then click and word for copy this sentence
click if word for copy if x then y
click each or some for copy sentence with this word`],
 ['logic sentence',`in basic rule 4 . you first write logic sentence
in this logic sentence . each sentence symbol have number
you second write 1 sentence for each number from 1 to most number
@axiom4(or(p(1),not(p(1))),in(x(1),{1}))
click sentence . click 1 for write first sentence symbol
example . first click and
click or . write sentence 1 . write sentence 2
click or . write sentence 3 . write sentence 4
@and(or(p(1),p(2)),or(p(3),p(4)))
if each sentence symbol be no . then this logic sentence be no
so this logic sentence no fit basic rule 4`,'logic'],
 ['each and some',`first click each or some
second write variable . third write clause
@any(x(1),exist(x(2),in(x(1),{x(2)})))
example . click each . click x . click and . write 2 clause
@any(x(1),and(in(x(1),{1,2}),out(x(1),{3})))
in each x de clause . game write and ness by`],
 ['question and wordline',`question mean you must prove de sentence
wordline 1 mean first wordline de sentence
you also can click riddle de clause for copy this clause
clause 1 mean next sentence de first clause
clause 2 mean next sentence de second clause
@operand(and(in(1,{1}),out(2,{1})),2)
game write second clause
@out(2,{1})
in sentence with each or some . you can choose this variable de clause
@scope(any(x(1),in(x(1),{x(1)})))
game write each x de clause
@in(x(1),{x(1)})`],
 ['modify',`while you write sentence
click empty square for write in this square
if and word connect 2 clause . then click and word for choose this sentence
if you click erase . then 1 empty square replace this sentence
click anti for anti prev modify ness
you also can replace and word without erase
example . click and word . click or
or word replace and word . pair clause unchange
click or word . click no
no word and 1 empty square replace this sentence
click in or out for choose sentence with this word
while you write other word
click word for choose word
if you click new word . then new word replace you choose de word
again click you choose de word for write on this word de left
click write window de space for continue write
click empty word for write empty
click new wordline for start new wordline
click erase for erase last word
click destroy for erase all word
click erase wordline for erase prove ness de last wordline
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
1 and 5 be in first group and out second group
2 be out first group and in second group
in 1 . 2 . 3 and 5 de group . each be in first group or in second group`],
 ['sequence de group and item de group',`in this game . stage can have 2 same sequence
dot can have 2 same key
@<2~{K(1),K(1),K(2)}>
on 2 . key de amount be 3
erase 1 key with number 1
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
in this game . each dot have 1 item de group
item func on this dot be this group
2 different dot can have same item de group
@<1~{K(3)},2~{K(3)}>
if dot have 0 item . then this group de amount be 0`],
 ['if and then',`in next sentence . first clause be x . second clause be y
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
modify de variant . 1988
second book . logic . third variant . 2014
third book . math . picture and shake air de art
translate de variant . 1997`],
 ['other helper',`real strong thank tester and other helper
real strong also thank logic teacher and other logic game de creator`]
 ],
 errors:{
 syntax:'you write de sentence no fit this rule',unavailable:'you cannot use this rule in this riddle',
 limit:'amount morethan limit',reference:'this wordline inexist',scope:'after you end this if . you cannot use this wordline',
 assumption:'in all you no end de if . choose last if de first wordline',type:'you cannot use this type de sentence',index:'you cannot choose this number',
 chain:'this sequence no fit this rule',key:'key or lock no fit this rule',variable:'you cannot use this variable',
 mismatch:'you choose de wordline no fit this rule',contradiction:'you cannot end this if by this pair sentence',
 substitution:'new dot cannot replace this dot',free:'you cannot use this variable in this rule',
 tautology:'this logic sentence can be no',data:'computer cannot store or read this data'
 }
};
