import { INotificable } from "./INotificable";

export class SMS {
    private numeroTelefono: string;
    private mensaje: string;

    constructor(numeroTelefono: string, mensaje: string) {
        this.numeroTelefono = numeroTelefono;
        this.mensaje = mensaje;
    }
    
    public getNumeroTelefono(): string {
        return this.numeroTelefono;
    }   
    public setNumeroTelefono(numeroTelefono: string): void {
        this.numeroTelefono = numeroTelefono;
    }
    public getMensaje(): string {
        return this.mensaje;
    }
    public setMensaje(mensaje: string): void {
        this.mensaje = mensaje;
    }   

    public enviarMensaje(): void {
        console.log(`Enviando SMS al número ${this.numeroTelefono} con el mensaje: ${this.mensaje}`);
    }   

}
