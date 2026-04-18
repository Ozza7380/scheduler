const jadwal = [
    { jam: 11, menit: 37, pesan: "Belajar!"},
    { jam: 11, menit: 30, pesan: "Istirahat"}
]

let lastTrigger = ""

setInterval(() => {
    const now = new Date()
    const current = now.getHours() + ":" + now.getMinutes()

    console.clear()
    console.log("Sekarang:", now.toLocaleTimeString())

    jadwal.forEach(toDo => {
        const target = toDo.jam + ":" + toDo.menit
        if (current === target && lastTrigger !== target) {
    console.log("Waktunya", toDo.pesan)
    lastTrigger = target
      }
    })
}, 1000);