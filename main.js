let age=+prompt ("Введите свой возраст")
if (age<=18 && age>0) {
    alert("Иди учись  двоечник")
}else if (age >18&& age<=50 ) {
    alert("Идите работайте а то денег не будет")
}else if (age >50&& age<=59 ) {
    alert("Скоро пенсия")
}else if (age >59 && age<=100) {
    alert("Вы пенсионер")
}else{
    alert("Вы не дибил но что то пошло не поплану")
}




let time=+prompt ("Введите  время от 1 до 24")
switch(true){
    case(time>0&&time<=4):alert(`${time}:00 ночи`); break
        case(time>4&&time<=11):alert(`${time}:00 утра`); break
           case(time>11&&time<=16):alert(`${time}:00 дня`); break
              case(time>16&&time<=23):alert(`${time}:00 вечера`); break
               case(time===24||time===0):alert(`ВСЁ СПАТЬ БЫСТРО!!!`); break
               default:alert(`Вы не дибил но что то пошло не поплану`); break
}  





 let num1=+prompt("Введите первое число")
  let num2=+prompt("Введите второе число")
   let num3=+prompt("Введите третье число")
   if (num1<num2&&num1>num3||num1>num2&&num1<num3) {
    alert("Средние число"+num1)
    if (num2<num1&&num2>num3||num2>num1&&num2<num3)
    alert("Средние число"+num2)
    
   }else{
    alert("Средние число"+num2)
   }