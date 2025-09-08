function chooseWinner() {
  let rows = document.querySelectorAll("#participants tr");
  let max = rows.length - 1; // исключаем заголовок
  let winner = Math.floor(Math.random() * max) + 1;
  let name = rows[winner].cells[1].innerText;
  document.getElementById("result").innerText = "🎉 Победитель: " + name;
}
