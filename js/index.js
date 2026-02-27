// String metodlari 

// 1 - length ( uzunlik )
let text = "AAARAAAB"
console.log(text.length); 



// 2 - toLowerCase() - hamma stringdagi valueni kichik harflarga ogiradi
let abduraufFazliddinov = "Abdurauf"
console.log(abduraufFazliddinov.toLowerCase);



// 3 - toUpperCase() - hamma stringdagi valueni katta harflarga ogiradi
let ism = "zilola"
console.log(ism.toUpperCase);



// 4 - slice(start , end) - kesib beradi index boyicha va manfiy sonlarni ham qabul qiladi
let name = "Muhammadbobur"
console.log(name.slice(-5).toUpperCase()); // bobur
console.log(name.slice(0.8));//Muhammad


// 5 - split() - stringdagi valueni arrayga otkazish
let men = "Behruz"
console.log(men.split());
console.log(men.split(""));



// 6 - chartaAt() - siz kiritgan indexdagi valueni qaytarib beradi
let a = "Pumpkins"
console.log(a.charAt(1));



// 7 - substring - kesib berish
let b = "Web dasturlash"
console.log(b.substring(0,3));
console.log(b.substring(-3)); // ❌ ishlamaydi



// 8 - concat() - ikki qiymatni birlashtirish
let d = "Java"
let h = "Script"
console.log(d.concat(h));


// 9 - trim() - boshidagi va oxridagi bo'sh joylarni olib tashlash
let l = " NodeJs "
console.log(l);
console.log(l.trim());


// 10 - replace(take , put) - o'rin almashtirish
let g = "MuhammadOmar"
console.log(g.replace("O" , "u"));


// 11 - replaceAll() - hammasini o'zgartiradi
let fruit = "banana"
console.log(fruit.replaceAll("a" , "i"));


// 12 - startsWith() - valueni bosh qiymatini booleon orqali tekshiradi
let p = "Dada"
console.log(p.startsWith("D")); // true


// 13 - endsWidth() - valueni ohirgi qiymatini booleon orqali tekshiradi
console.log(p.endsWith("c")); //false



// 14 - includes() - booleon qiymat qaytadi qachonki o'zgaruvchida biz bergan value bo'lsa
let v ="USPolo LoroPiano"
console.log(v.includes("Piano"));









 






