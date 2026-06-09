import { Injectable } from "@nestjs/common";
import { BaseQueryService } from "src/_shared/database/services/generic-bd.service";
import { GeminiRecomendation } from "../entities/gemini-recomended.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { TransactionContextService } from "src/_shared/database/services/transaction-context.service";
import { RecomendatedMacrosResponse } from "../dto/recomendated-macros.response";
import { RecomendatedMacrosDto } from "../dto/recomendated-macros.dto";

@Injectable()
export class GeminiRecomendationDbService extends BaseQueryService<GeminiRecomendation> {

    constructor(
        @InjectRepository(GeminiRecomendation)
        repository: Repository<GeminiRecomendation>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    public async insert(recomendatedIaDto: RecomendatedMacrosResponse, userId: string) {
        const recomendated = this.getRepo().create({
            ...recomendatedIaDto,
            user: { id: userId }
        });
        return await this.getRepo().save(recomendated);
    }


    public async updateByUserId(recomendatedIaDto: RecomendatedMacrosResponse, userId: string) {
        let recomendated = await this.getRepo().findOne({
            where: { user: { id: userId } }
        });
        if(!recomendated) return
        this.getRepo().merge(recomendated, recomendatedIaDto);
        // 4. Guardar (TypeORM sabe si hacer INSERT o UPDATE automáticamente gracias al ID)
        return await this.getRepo().save(recomendated);
    }


    public async save(r: GeminiRecomendation) {
        return await this.getRepo().save(r);
    }
    
}
