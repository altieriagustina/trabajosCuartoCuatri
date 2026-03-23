import { INotificable } from "./INotificable";

export class Email {
    private direccionEmail: string;
    private destinatario: string;
    private mensaje: string;

    constructor(direccionEmail: string, destinatario: string, mensaje: string) {
        this.direccionEmail = direccionEmail;
        this.destinatario = destinatario;
        this.mensaje = mensaje;
    }

    public getDireccionEmail(): string {
        return this.direccionEmail;
    }
    public setDireccionEmail(direccionEmail: string): void {
        this.direccionEmail = direccionEmail;
    }
    public getDestinatario(): string {
        return this.destinatario;
    }
    public setDestinatario(destinatario: string): void {
        this.destinatario = destinatario;
    }
    public getMensaje(): string {
        return this.mensaje;
    }
    public setMensaje(mensaje: string): void {
        this.mensaje = mensaje;
    }
    
    public enviarMensaje(): void {
        console.log(`Enviando email a ${this.destinatario} con el mensaje: ${this.mensaje}`);
    }
}