import { JogadorSimplesDto } from "../../jogadores/dto/jogador.dto";
import { PartidaResultadoSimplesDto } from "../../partidas/dto/partida.dto";
import { Fase } from "../../partidas/fase";
import { StatusTorneio } from "../status";
import { Torneio } from "../torneio";

export class TorneioDto{
    id: number;
    titulo: string;
    status: StatusTorneio;

    constructor(torneio: Torneio) {
        this.id= torneio.id;
        this.titulo = torneio.titulo;
        this.status = torneio.status;
    }
}

export class FaseResultadoDto {
    fase: Fase;
    partidas: PartidaResultadoSimplesDto[];
}

export class ResultadoTorneioDto {
    torneioId: number;
    campeao?: JogadorSimplesDto;
    fases: FaseResultadoDto[];
}