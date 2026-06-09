import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CalculateMacrosDto } from '../dto/calculate-macros.dto';
import { RecomendatedMacrosResponse } from '../dto/recomendated-macros.response';
import { CalculateMacrosByAlimentDto } from '../dto/calculate-macros-by-note.dto';
import { CalculatedEatedAiResponse } from '../dto/calculated-aliment-by-ai.response';
import { GeminiRecomendationDbService } from './gemini-recomended-db.service';
import { TokenPayload } from 'src/_shared/jwt-token';
import { Token } from 'typescript';

@Injectable()
export class GeminiAiService {
    private model;

    constructor( 
        private readonly geminiDbService: GeminiRecomendationDbService, 
        private configService: ConfigService
    ) {
        const genAI = new GoogleGenerativeAI(
            this.configService.get<string>('GEMINI_API_KEY')!
        );

        this.model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            generationConfig: {
                responseMimeType: 'application/json',
            }
        });
    }

    async calculateConsume(data: CalculateMacrosDto, payload: TokenPayload) {
        let exerciseTypeArray = {
            "s": "Entrenamiento de fuerza con pesas",
            'c': 'Entrenamiendo de cardio',
            'd': 'Entrenamiento deportivo convencional',
            'm': 'Ejercicios de movilidad ligeros',
            'x': 'Entrenamiento mixto (fuerza y cardio)'
        }
        let goalTypeArray = {
            "f": "Enfocado en la perdida de grasa limpia sin perder musculo, de forma rapida",
            'm': 'Mantenimiento, se quiere mantener el musculo, peso y la grasa tal como se esta ahora',
            'r': 'Recomposicion, dependiendo el peso dado, se enfoca en ganar musculo o perder grasa',
            'g': 'Ganar musculo de forma limpia, pero un tanto agresiva, sin llegar a ser un volumen sucio'
        }
        const objectToExplay = {
            edad: data.age,
            diasEjercicioPorSemana: data.exercisePerWeek,
            tipoDeEjercicio: exerciseTypeArray[data.exerciseType],
            sexo: data.gender == 'w' ? 'Mujer': 'Hombre',
            meta: goalTypeArray[data.goalType] ,
            detallesDeLaMeta: data.goalDescription ?? undefined,
            alturaCentimetros: data.heightCm,
            pesoKilogramos: data.weightKgs,
        }
        const prompt = `
            Eres un Nutricionista Deportivo experto. Calcula macros basados en este JSON:
            ${JSON.stringify(objectToExplay)}

            ### REGLAS TÉCNICAS:
            1. TMB: Mifflin-St Jeor (Asume 25 años y 173cm si no se proveen).
            2. Actividad (ejercicioPorSemana): 0-1: 1.2 | 2-3: 1.375 | 4-5: 1.55 | 6-7: 1.725. (tambien considera detalles particulares de la nota de especificacion)
            3. Meta: 
               - "perder/definir": -500 kcal.
               - "ganar/fuerte": +400 kcal.
               - "mantener": +0 kcal.
            4. Macros:
               - Proteína: Si pesas=true -> 2.2g/kg. Si pesas=false -> 1.8g/kg.
               - Grasa: 25% del presupuesto calórico total.
               - Carbohidratos: Resto de calorías hasta completar objetivo.
            
            ### SALIDA:
            Devuelve exclusivamente este esquema JSON (weeksToReachTheGoal: numero de semanas si se sigue este plan para alcanzar la meta) :
            {
                caloriesObjective: number;
                sugarMaximumGrams: number;
                carbohydratesGrams: number;
                fatGrams: number;
                proteinGrams: number;
                sodiumGrams: number;        "Estrictamente en gramos, Si es miligramos, hacer la conversion de mg a g aunque queden en decimales"
                idealWeightKg: number;
                weeksToReachTheGoal: number;
                waterLiters: number;
                maintenanceCalories: number
            }`;
            

        try {
            const result = await this.model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            
            const recomendation = JSON.parse(text) as RecomendatedMacrosResponse;
            
            const recomendedExists = await this.geminiDbService.findOneWhere({ user: { id: payload.id } })
            if( !recomendedExists ){
                await this.geminiDbService.insert(recomendation, payload.id)
                return recomendation
            }else{
                await this.geminiDbService.updateByUserId(recomendation, payload.id)
                return recomendation
            }
            
        } catch (error) {
            console.error("Error calculando macros con Gemini:", error);
            throw new Error("No se pudo calcular el plan nutricional");
        }
    }






    async calculateConsumedByNoteAi(data: CalculateMacrosByAlimentDto) {
        const prompt = `
            Eres un Nutricionista y Nutriólogo Deportivo experto especializado en alimentación mexicana.

            Analizarás una nota escrita por el usuario sobre lo que consumió.

            REGLAS:

            * Calcula las macros y calorías basándote en una estimación razonable.
            * Si una cantidad no está especificada, utiliza una porción estándar común en México.
            * Si no puedes estimar el peso consumido, usa 0.
            * Los nutrientes deben expresarse en gramos.
            * calories debe expresarse en kcal.
            * Si existen varios alimentos, suma todos los nutrientes.
            * Corrige errores ortográficos evidentes al generar la descripción.
            * description debe contener una descripción limpia de lo que entendiste.
            * Si el texto está vacío o no contiene alimentos identificables, devuelve todos los valores numéricos en 0.
            * Considera preparaciones típicas mexicanas y tablas nutrimentales comunes de México.
            * No solicites información adicional.
            * No expliques cálculos.
            * No agregues texto fuera del JSON.

            RESPONDE ÚNICAMENTE CON ESTE JSON VÁLIDO:

            {
            "quantityGrams": number,
            "description": string,
            "calories": number,
            "protein": number,
            "carbohydrates": number,
            "sugar": number,
            "fat": number,
            "sodium": number   "Si es miligramos, hacer la conversion a gramos aunque queden en decimales"
            }

            NOTA DEL USUARIO:

            ${data.eated}
        `;
            

        try {
            const result = await this.model.generateContent(prompt);
            const response = result.response;
            const text = response.text();
            
            return JSON.parse(text) as CalculatedEatedAiResponse;
        } catch (error) {
            console.error("Error calculando macros con Gemini:", error);
            throw new Error("No se pudo calcular el plan nutricional");
        }
    }


    




    async getLastRecomendation(payload: TokenPayload){
        const lastRecomendation = await this.geminiDbService.findOneWhere({ user: { id: payload.id } })
        return lastRecomendation
    }


}