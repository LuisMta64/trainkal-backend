import { Injectable } from '@nestjs/common';
import { AlimentsDbService } from './aliment-db.service';
import { CreateAlimentDto } from '../dto/aliment.dto';
import { SearchAlimentDto } from '../dto/aliment.query';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';

@Injectable()
export class AlimentsLogicService {
    constructor(private readonly alimentsDbService: AlimentsDbService) {}

    async createAliment(createAlimentDto: CreateAlimentDto) {
        return await this.alimentsDbService.insert(createAlimentDto);
    }
    async createAlimentMany(createAlimentDto: CreateAlimentDto[]) {
        return await this.alimentsDbService.insertManyFast(createAlimentDto);
    }
    async getAliments( pagination: Pagination, searchBy?: SearchAlimentDto ) {
        if(searchBy){
            const { data, total } = await this.alimentsDbService.getByQueryParams( searchBy, pagination)
            return { data, total }
        }
        const { data, total } = await this.alimentsDbService.findWhere( { }, pagination,);
        return { data, total }
    }
}
