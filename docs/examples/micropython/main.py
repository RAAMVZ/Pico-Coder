from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

for count in range(10):
    print("Pico", count)
    led.toggle()
    sleep(0.5)
