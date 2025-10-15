let data = []
let myTodo = $("#myTodo")
let validasiInput = $("#validasi_input")
let checkbox = $("#checkbox")
let todo = $("#to_do")
let done = $("#Done")

$("#submit").on("click", function () {

  if (myTodo.val() === "") {
    validasiInput.html("input tidak boleh kosong")
    return
  }

  data.push({
    id: Date.now(),
    task_list: myTodo.val(),
    status: checkbox.is(":checked")
  })

  render()
})

function deletelist(id) {
  data = data.filter(d => d.id !== id)
  render()
}

function render() {
  let dataTodo = data.filter(d => d?.status === false)
  let dataDone = data.filter(d => d.status === true)

  todo.html(
    $.map(dataTodo, (d) =>
      `<li>${d.task_list}
        <button class="btn btn-sm btn-danger ms-2" onclick="deletelist(${d.id})">x</button>
      </li>`
    ).join("")
  )

  done.html(
    $.map(dataDone, (d) =>
      `<li>${d.task_list}
        <button class="btn btn-sm btn-danger ms-2" onclick="deletelist(${d.id})">x</button>
      </li>`
    ).join("")
  )

  console.log("FORM MY TODO:", JSON.stringify(data))
}
