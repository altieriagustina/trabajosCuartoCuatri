import { Cuenta } from "./Cuenta";

export class CuentaAhorro extends Cuenta {

    public constructor(pSaldoCuenta: number, pNumeroCuenta: number, pTitularCuenta: string) {
        super(pSaldoCuenta, pNumeroCuenta, pTitularCuenta);
    }

}