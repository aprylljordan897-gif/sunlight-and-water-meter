let Time = 0
let Moisturelevel = 0
let reading = 0
basic.showNumber(0)
basic.forever(function () {
    reading = input.lightLevel()
    led.plotBarGraph(
    reading,
    225
    )
    if (input.buttonIsPressed(Button.A)) {
        basic.showNumber(reading)
    }
    if (input.buttonIsPressed(Button.B)) {
        Moisturelevel = pins.analogReadPin(AnalogPin.P0)
        serial.writeNumbers([Time, Moisturelevel])
        if (Moisturelevel > 175) {
            basic.showIcon(IconNames.Umbrella)
        } else {
            basic.showIcon(IconNames.StickFigure)
        }
        basic.pause(1000)
        Time += 1
    }
})
