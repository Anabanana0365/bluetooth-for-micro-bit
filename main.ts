
namespace bluetooth for micro:bit {
    let started = false
    let connected = false
    let lastMessage = ""
    let receivedHandler: (message: string) => void = function () {}
    let connectedHandler: () => void = function () {}
    let disconnectedHandler: () => void = function () {}
    let transmitPower = 6

    /**
     * Start Bluetooth communication
     */
    //% block="start Bluetooth"
    //% blockGap=8
    //% weight=100
    export function start() {
        if (!started) {
            started = true

            bluetooth.startUartService()

            bluetooth.onBluetoothConnected(function () {
                connected = true
                connectedHandler()
            })

            bluetooth.onBluetoothDisconnected(function () {
                connected = false
                disconnectedHandler()
            })

            bluetooth.onUartDataReceived(
                serial.delimiters(Delimiters.NewLine),
                function () {
                    lastMessage = bluetooth.uartReadUntil(
                        serial.delimiters(Delimiters.NewLine)
                    )
                    receivedHandler(lastMessage)
                }
            )
        }
    }

    /**
     * Run code when a complete line is received
     */
    //% block="on Bluetooth received"
    //% draggableParameters="reporter"
    //% weight=95
    export function onReceived(handler: (message: string) => void) {
        receivedHandler = handler
    }

    /**
     * Run code when a Bluetooth device connects
     */
    //% block="on Bluetooth connected"
    //% weight=85
    export function onConnected(handler: () => void) {
        connectedHandler = handler
    }

    /**
     * Run code when a Bluetooth device disconnects
     */
    //% block="on Bluetooth disconnected"
    //% weight=84
    export function onDisconnected(handler: () => void) {
        disconnectedHandler = handler
    }

    /**
     * Set Bluetooth transmit power (0 = lowest, 7 = highest)
     */
    //% block="Bluetooth set transmit power %power"
    //% power.min=0 power.max=7 power.defl=6
    //% weight=86
    export function setTransmitPower(power: number) {
        transmitPower = Math.clamp(0, 7, Math.round(power))
        bluetooth.setTransmitPower(transmitPower)
    }

    /**
     * Get the configured Bluetooth transmit power
     */
    //% block="Bluetooth transmit power"
    //% weight=83
    export function getTransmitPower(): number {
        return transmitPower
    }

    /**
     * Send text over Bluetooth
     */
    //% block="Bluetooth send text %message"
    //% weight=90
    export function sendText(message: string): boolean {
        if (started && connected) {
            bluetooth.uartWriteLine(message)
            return true
        }
        return false
    }

    /**
     * Send a number over Bluetooth
     */
    //% block="Bluetooth send number %number"
    //% weight=80
    export function sendNumber(number: number): boolean {
        if (started && connected) {
            bluetooth.uartWriteLine("" + number)
            return true
        }
        return false
    }

    /**
     * Get last received message
     */
    //% block="Bluetooth last received message"
    //% weight=70
    export function getMessage(): string {
        return lastMessage
    }

    /**
     * Check connection
     */
    //% block="Bluetooth is connected"
    //% weight=60
    export function isConnected(): boolean {
        return connected
    }

    /**
     * Clear received message
     */
    //% block="Bluetooth clear message"
    //% weight=50
    export function clearMessage() {
        lastMessage = ""
    }
}
