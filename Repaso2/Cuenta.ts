export class Cuenta {
    protected saldoCuenta: number;
    protected numeroCuenta: number;
    protected titularCuenta: string;

    public constructor(pSaldoCuenta: number, pNumeroCuenta: number, pTitularCuenta: string) {
        this.saldoCuenta = pSaldoCuenta;
        this.numeroCuenta = pNumeroCuenta;
        this.titularCuenta = pTitularCuenta;
    }

    //getters

    public getSaldoCuenta(): number {
        return this.saldoCuenta;
    }

    public getNumeroCuenta(): number {
        return this.numeroCuenta;
    }

    public getTitularCuenta(): string {
        return this.titularCuenta;
    }

    //setters

    public setSaldoCuenta(saldoCuenta: number): void {
        this.saldoCuenta = saldoCuenta;
    }

    public setNumeroCuenta(numeroCuenta: number): void {
        this.numeroCuenta = numeroCuenta;
    }

    public setTitularCuenta(titularCuenta: string): void {
        this.titularCuenta = titularCuenta;
    }

    //metodos

    public depositarDinero(monto: number): void {
        this.saldoCuenta += monto;
    }

    public retirarDinero(monto: number): void {
        if (monto > this.saldoCuenta) {
            console.log("No se puede retirar esa cantidad, saldo insuficiente.");
        } else {
            this.saldoCuenta -= monto;
        }
    }
}