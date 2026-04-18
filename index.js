const jadwal = [
    { jam: 11, menit: 29, pesan: "Belajar!"},
    { jam: 11, menit: 30, pesan: "Istirahat"}
]

setInterval(() => {
    const now = new Date()

    console.clear()
    console.log("Sekarang:", now.toLocaleTimeString())

    jadwal.forEach(toDo => {
        if (now.getHours() === toDo.jam && now.getMinutes() === toDo.menit) {
    console.log("Waktunya", toDo.pesan)
     }
    })
}, 1000);