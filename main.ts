radio.setGroup(7)

let x = 0
let y = 0

radio.onReceivedValue(function (name, value) {
    if (name == "x") x = value
    if (name == "y") y = value
})

basic.forever(function () {
    if (y > 700) {
        TPBot.move(TPBotDirection.Forward, 50)
    } else if (y < 300) {
        TPBot.move(TPBotDirection.Backward, 50)
    } else if (x > 700) {
        TPBot.turn(TPBotTurnDirection.Right, 40)
    } else if (x < 300) {
        TPBot.turn(TPBotTurnDirection.Left, 40)
    } else {
        TPBot.stop()
    }
})
