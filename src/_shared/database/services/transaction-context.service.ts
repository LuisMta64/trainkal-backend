import { Injectable } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { EntityManager } from 'typeorm';


//? ESTE SERIVICIO SERA HEREDADO POR GENERIC-BD SERVICE
//? NOS PROVEE PODER HACER "SET" Y "GET" AL REPO SACADO DIRECTAMENTE DE DATASOURCE
//? NOS PERMITIRA PODER HACER TRANSACCIONES ENTRE TODOS LOS SERVICIOS
//* POR SI ALGO FALLA, PODER DAR ROLLBACK
@Injectable()
export class TransactionContextService {
    constructor(private readonly cls: ClsService) { }

    //* NO SETEAMOS A UNA PROPIEDAD DE LA CLASE, SETEAMOS A LA MEMORIA PRIVADA DE CADA PETICION
    //* PARA ASI, EVITAR QUE CUANDO HAYA 2 PETICIONES AL MISMO TIEMPO, CHOQUEN CON LOS SINGLETON REPOSITORY
    setManager(manager: EntityManager) {
        this.cls.set('tx_manager', manager);
    }

    //* CLS NOS PERMITE TENER UN "STORAGE PRIVADO" PARA CADA "PETICION" (MEMORY ASYNC)
    //* PARA QUE HAYA UN MANAGER POR CADA PETICION Y LAS TRANSACCIONES NO CHOQUEN (COMO LO HARIAN EN INJECTREPOSITORY )
    getManager(): EntityManager | undefined {
        return this.cls.get('tx_manager');
    }
}

