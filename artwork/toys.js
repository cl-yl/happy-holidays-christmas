// Small painted wooden toys, drawn on 100 × 100 tiles.
const toys=(()=>{
 const red='#ed5364', mint='#4bbda0', sun='#ffc64e', blue='#72bde8', pink='#ffa6bd', cream='#fff6d9', ink='#66332b', lilac='#b39be8'
 const p=(d,c=cream)=>'<path d="'+d+'" fill="'+c+'"/>'
 const o=(x,y,r,c=cream,h=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>'
 const b=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const g=(s,t)=>'<g transform="'+t+'">'+s+'</g>'
 const face=(x,y)=>o(x-9,y,2,ink)+o(x+9,y,2,ink)+p('M'+(x-4)+' '+(y+4)+'q4 6 8 0','none')
 const star=p('M50 10L61 36L90 39L68 58L74 86L50 72L26 86L32 58L10 39L39 36Z',sun)
 const pin=p('M18 70Q13 55 21 40Q25 34 20 26A9 9 0 1 1 34 26Q29 34 33 40Q41 55 36 70Z')+b(20,31,14,7,red)
 const wheel=x=>o(x,72,13,ink)+o(x,72,7,sun)
 const rows=[
 ['Spinning top',g(b(44,8,12,28,sun)+p('M13 45Q50 7 87 45L50 93Z',red)+p('M21 55H79L68 69H32Z',mint)+o(50,43,37,sun,9), 'rotate(13 50 50)')],
 ['Lucky frog',o(22,74,16,mint,10)+o(78,74,16,mint,10)+o(50,57,35,mint,28)+o(32,32,16,mint)+o(68,32,16,mint)+o(32,32,9)+o(68,32,9)+o(32,32,4,ink)+o(68,32,4,ink)+p('M36 56Q50 75 64 56',pink)],
 ['Yo-yo',p('M42 36Q5 0 16 48Q22 91 53 54','none')+o(56,56,35,red)+o(61,53,30,sun)+g(star,'translate(35 27) scale(.52)')],
 ['Mini skittles',pin+g(pin,'translate(24 -12)')+g(pin,'translate(48 0)')+o(48,74,17,blue)+o(44,68,2,ink)+o(53,68,2,ink)+o(48,76,2,ink)],
 ['Fortune fish',p('M67 48L92 26L89 74L67 57',sun)+p('M30 33Q39 6 60 18L65 38',red)+o(42,51,35,red,25)+o(25,46,7)+o(24,46,3,ink)+p('M47 50Q74 29 60 60Q55 68 47 50',sun)+p('M12 57Q20 64 26 57','none')],
 ['Pocket whistle',g(o(28,56,21,blue)+p('M28 35H91V53H55Q52 82 28 77Z',blue)+b(42,35,15,9,ink,1)+o(27,56,10,cream)+o(27,56,5,ink),'rotate(-23 50 50)')],
 ['Spotty dice',g(b(17,17,66,66,red,14)+[[32,32],[68,32],[50,50],[32,68],[68,68]].map(([x,y])=>o(x,y,6)).join(''),'rotate(-14 50 50)')],
 ['Puzzle piece',p('M17 32H38C18 -3 82 -3 62 32H83V51C52 32 52 91 83 72V90H17V70C-6 88 -6 35 17 51Z',lilac)+face(39,56)],
 ['Toy racer',p('M10 70V48L26 46L38 26H63L75 46L91 51V70Z',red)+p('M33 46L42 32H59L67 46Z',blue)+wheel(28)+wheel(72)+b(44,52,13,7,sun)],
 ['Pocket train',p('M11 68V21H50V46H86V68Z',mint)+b(6,15,48,9,red)+b(20,30,20,17,cream)+b(64,25,14,21,sun)+b(59,21,24,9,red)+wheel(27)+wheel(68)],
 ['Paper crown',p('M14 76L6 23L32 46L50 13L68 46L94 23L86 76Z',sun)+b(14,68,72,13,red)+o(50,51,9,mint)+o(8,23,5,pink)+o(92,23,5,pink)+o(50,13,6,pink)],
 ['Striped marbles',[[33,38,red],[68,46,blue],[44,71,mint]].map(([x,y,c])=>g(o(0,0,22,c)+p('M-20 7Q8 14 15 -15Q12 24 -20 7',sun)+o(-8,-9,4),'translate('+x+' '+y+')')).join('')],
 ['Magic cards',g(b(22,14,50,68,red),'rotate(-20 47 48)')+g(b(32,17,50,68,cream)+p('M57 69L39 48C34 33 50 29 57 41C64 29 80 33 75 48Z',red),'rotate(12 57 51)')],
 ['Teddy bear',o(23,22,14,'#d98b50')+o(77,22,14,'#d98b50')+o(50,68,25,'#d98b50')+o(50,39,31,'#e7a462',27)+face(50,39)+o(26,78,13,'#e7a462')+o(74,78,13,'#e7a462')+b(33,63,34,9,red)],
 ['Pocket maze',o(50,50,42,mint)+o(50,50,35)+p('M24 56V33H64V48H44V65H75V42M31 75H58','none')+o(34,46,6,red)],
 ['Wind-up robot',b(46,9,8,20,mint)+o(50,10,6,red)+b(17,26,66,39,blue,12)+b(25,34,50,23,cream)+face(50,42)+b(30,65,40,25,red)+o(50,77,6,sun)+b(14,67,16,14,sun)+b(70,67,16,14,sun)],
 ['Star clip',b(34,16,32,76,mint,16)+b(44,21,12,61,cream)+g(star,'translate(10 -4) scale(.8)')+face(50,38)],
 ['Toy drum',b(14,28,72,54,red)+p('M14 33L32 72L50 33L68 72L86 33',sun)+o(50,30,36,cream,12)+b(13,73,74,10,mint)+p('M20 10L44 34M82 9L59 32','none')+o(20,10,6,sun)+o(82,9,6,sun)],
 ['Wooden duck',p('M10 47Q6 86 54 83Q90 81 80 46L50 41Q38 65 10 47Z',sun)+o(63,35,23,sun)+o(68,30,4,ink)+p('M80 35L96 42L80 47Z',red)+o(42,65,17,'#ff973b',9)],
 ['Tree cutter',p('M50 6L82 45H70L92 76H61V91H39V76H8L30 45H18Z',mint)+p('M50 22L65 37H54L75 68H25L46 37H35Z',cream)],
 ['Tiny telescope',g(b(10,38,30,24,blue)+b(34,33,30,34,sun)+b(57,29,29,42,red)+b(80,24,12,52,mint)+b(6,34,10,32,mint),'rotate(-28 50 50)')],
 ['Hot chocolate',p('M66 37C104 25 103 78 65 72L65 62C89 69 91 41 66 48Z',red)+p('M12 32H74L71 71Q69 90 43 90Q17 90 15 71Z',red)+o(43,32,31,cream,11)+o(43,34,26,'#904626',7)+g(b(23,21,16,14,cream,4),'rotate(-15 31 28)')+g(b(44,22,16,14,cream,4),'rotate(15 52 29)')+p('M31 14Q25 10 31 4M51 14Q57 9 51 3','none')+o(43,64,21,cream,17)+face(43,61)],

 ['Toy rocket',g(p('M33 60L16 83L40 78H60L84 83L67 60',red)+p('M50 6Q21 30 35 77H65Q79 30 50 6Z')+p('M34 30Q39 15 50 6Q61 15 66 30Z',red)+o(50,46,10,blue)+p('M40 77Q40 87 50 96Q60 87 60 77Z',sun),'rotate(23 50 50)')],
 ['Bouncy ball',o(50,50,40,pink)+p('M11 41Q65 75 75 19Q85 77 24 80Q13 68 11 41',mint)+o(33,28,9,cream,5)]
 ]
 return rows.map(([name,art])=>({name,svg:'<svg aria-hidden="true" viewBox="-10 -10 120 120" stroke="'+ink+'" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'}))
})()
