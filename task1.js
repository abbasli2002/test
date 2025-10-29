let ədəd1 = 7
let ədəd2 = 5
let işarə = "*"

if (ədəd1 >=0 && ədəd2 >=0 && işarə == "+" ) {
    let toplam = ədəd1 + ədəd2
    console.log(toplam);

}else if(işarə == "-"){
    let çıxma = ədəd1 - ədəd2
    console.log(çıxma);
    
}else if(işarə == "*"){
    let vurma = ədəd1 * ədəd2
    console.log(vurma);
    
}else if(işarə == "/"){
    let bölmə = ədəd1 / ədəd2
    console.log(bölmə);

}else{
    console.log("Yanlış əməliyyat!");
    
}
