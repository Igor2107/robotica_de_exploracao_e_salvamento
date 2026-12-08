// SCENE DE VITORIA DO JOGO
export default class VictoryScene extends Phaser.Scene {

    // CONSTRUTOR DA SCENE
    constructor() {
        super('VictoryScene');
    }

    // CARREGAR O EFEITO SONORO DE VITORIA
    preload() {
        this.load.audio('somVictory', 'audio/victory.wav');
    }

    // CRIAR O ECRA DE VITORIA
    create() {

        // REPRODUZIR O SOM DE VITORIA
        this.sound.play('somVictory', {
            volume: 0.7
        });

        // FUNDO
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // TITULO PRINCIPAL
        this.add.text(
            640,
            180,
            'MISSAO CONCLUIDA!',
            {
                fontSize: '56px',
                color: '#65c77a',
                fontStyle: 'bold'
            }
        ).setOrigin(0.5);

        // MENSAGEM DE PARABENS
        this.add.text(
            640,
            270,
            'Parabens, operador!',
            {
                fontSize: '32px',
                color: '#ffffff'
            }
        ).setOrigin(0.5);

        // CONFIRMAR QUE TODOS OS SOBREVIVENTES FORAM RESGATADOS
        this.add.text(
            640,
            330,
            'Todos os sobreviventes foram resgatados.',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        // MENSAGEM DE SUCESSO DA OPERACAO
        this.add.text(
            640,
            375,
            'A operacao de salvamento foi um sucesso!',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        // CALCULAR OS MINUTOS E SEGUNDOS DA PARTIDA
        let minutos = Math.floor(this.tempoTotal / 60);
        let segundos = Math.floor(this.tempoTotal % 60);

        // FORMATAR O TEMPO NO FORMATO MM:SS
        let tempoFormatado =
            String(minutos).padStart(2, '0') + ':' +
            String(segundos).padStart(2, '0');

        // MOSTRAR O TEMPO TOTAL DA OPERACAO
        this.add.text(
            640,
            420,
            'Tempo total: ' + tempoFormatado,
            {
                fontSize: '28px',
                color: '#ffb347',
                fontStyle: 'bold'
            }
        ).setOrigin(0.5);

        // BOTAO JOGAR NOVAMENTE
        let botaoRecomecar = this.add.text(
            640,
            480,
            'JOGAR NOVAMENTE',
            {
                fontSize: '26px',
                color: '#ffffff',
                backgroundColor: '#347a43',
                padding: {
                    x: 25,
                    y: 15
                }
            }
        ).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        botaoRecomecar.setInteractive({
            useHandCursor: true
        });

        // ALTERAR A COR QUANDO O RATO PASSA POR CIMA
        botaoRecomecar.on('pointerover', () => {
            botaoRecomecar.setBackgroundColor('#489c59');
        });

        // RESTAURAR A COR QUANDO O RATO SAI
        botaoRecomecar.on('pointerout', () => {
            botaoRecomecar.setBackgroundColor('#347a43');
        });

        // REINICIAR O JOGO AO CLICAR NO BOTAO
        botaoRecomecar.on('pointerdown', () => {

            this.scene.start('GameScene', {
                nivel: 1,
                vidas: 5
            });

        });

        // BOTAO VOLTAR AO MENU
        let botaoMenu = this.add.text(
            640,
            570,
            'VOLTAR AO MENU',
            {
                fontSize: '22px',
                color: '#ffffff',
                backgroundColor: '#444444',
                padding: {
                    x: 25,
                    y: 12
                }
            }
        ).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        botaoMenu.setInteractive({
            useHandCursor: true
        });

        // ALTERAR A COR QUANDO O RATO PASSA POR CIMA
        botaoMenu.on('pointerover', () => {
            botaoMenu.setBackgroundColor('#666666');
        });

        // RESTAURAR A COR QUANDO O RATO SAI
        botaoMenu.on('pointerout', () => {
            botaoMenu.setBackgroundColor('#444444');
        });

        // VOLTAR AO MENU PRINCIPAL
        botaoMenu.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }

    // RECEBER OS DADOS ENVIADOS PELA GAME SCENE
    init(data) {
        this.tempoTotal = data.tempoTotal || 0;
    }
}