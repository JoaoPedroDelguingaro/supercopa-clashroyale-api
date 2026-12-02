import { Deck } from "../../regras/deck";
import { Jogador } from "../jogador";

export class JogadorCompletoDto {
    id: number;
    nick: string;
    trofeus: number;
    deck: Deck;
    torneiosGanhos?: number;

    constructor(jogador: Jogador) {
        this.id = jogador.id;
        this.nick = jogador.nick;
        this.trofeus = jogador.trofeus;
        this.deck = jogador.deck;
        this.torneiosGanhos = jogador.torneiosGanhos;
    }
}

export class JogadorSimplesDto {
    nick: string;
    trofeus: number;
    deck: Deck;

    constructor(jogador: Jogador) {
        this.nick = jogador.nick;
        this.trofeus = jogador.trofeus;
        this.deck = jogador.deck;
    }
}
