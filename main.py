Time = 0
Moisturelevel = 0
reading = 0
basic.show_number(0)

def on_forever():
    global reading, Moisturelevel, Time
    reading = input.light_level()
    led.plot_bar_graph(reading, 225)
    if input.button_is_pressed(Button.A):
        basic.show_number(reading)
    if input.button_is_pressed(Button.B):
        Moisturelevel = pins.analog_read_pin(AnalogPin.P0)
        serial.write_numbers([Time, Moisturelevel])
        if Moisturelevel > 175:
            basic.show_icon(IconNames.UMBRELLA)
        else:
            basic.show_icon(IconNames.STICK_FIGURE)
        basic.pause(1000)
        Time += 1
basic.forever(on_forever)
