const CASES = [1,2,5,10,50,100];

function buyCase(price){
    const user_id = prompt("Введи свой Telegram ID для теста"); 
    document.getElementById("result").innerHTML = "Открываем кейс за "+price+" TON... 🚀";

    fetch("http://localhost:5000/open_case", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({user_id: user_id, case_price: price})
    }).then(res=>res.json())
    .then(data=>{
        const car = data.car;
        document.getElementById("result").innerHTML = 
            `🎉 Поздравляем!<br>
             Ты получил: <b>${car.name}</b><br>
             Редкость: ${car.rarity}<br>
             Цена: ${car.price} TON`;
    });
}