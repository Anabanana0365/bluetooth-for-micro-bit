
namespace bluetooth for micro:bit {
    let started = false
    let connected = false
    let lastMessage = ""

    /**
     * Start Bluetooth communication
     */
    //% block="start Bluetooth"
    //% weight=100
    export function start() {
        if (!started) {
            started = true

            bluetooth.startUartService()

            bluetooth.onBluetoothConnected(function () {
                connected = true
            })

            bluetooth.onBluetoothDisconnected(function () {
                connected = false
            })

            bluetooth.onUartDataReceived(
                serial.delimiters(Delimiters.NewLine),
                function () {
                    lastMessage = bluetooth.uartReadUntil(
                        serial.delimiters(Delimiters.NewLine)
                    )
                }
            )
        }
    }

    /**
     * Send text over Bluetooth
     */
    //% block="Bluetooth send text %message"
    //% weight=90
    export function sendText(message: string) {
        if (started && connected) {
            bluetooth.uartWriteLine(message)
        }
    }

    /**
     * Send a number over Bluetooth
     */
    //% block="Bluetooth send number %number"
    //% weight=80
    export function sendNumber(number: number) {
        if (started && connected) {
            bluetooth.uartWriteLine("" + number)
        }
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
