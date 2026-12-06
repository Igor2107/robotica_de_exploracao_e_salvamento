
export default class VictoryScene extends Phaser.Scene {

    constructor() {
        super('VictoryScene');
    }
    preload() {
    this.load.audio('somVictory', 'audio/victory.wav');
}

    create() {

        this.sound.play('somVictory', {
    volume: 0.7
});

        // FUNDO
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // TITULO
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

        // MENSAGEM
        this.add.text(
            640,
            270,
            'Parabens, operador!',
            {
                fontSize: '32px',
                color: '#ffffff'
            }
        ).setOrigin(0.5);

        this.add.text(
            640,
            330,
            'Todos os sobreviventes foram resgatados.',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        this.add.text(
            640,
            375,
            'A operacao de salvamento foi um sucesso!',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        let minutos = Math.floor(this.tempoTotal / 60);
let segundos = Math.floor(this.tempoTotal % 60);

let tempoFormatado =
    String(minutos).padStart(2, '0') + ':' +
    String(segundos).padStart(2, '0');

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

        botaoRecomecar.setInteractive({
            useHandCursor: true
        });

        botaoRecomecar.on('pointerover', () => {
            botaoRecomecar.setBackgroundColor('#489c59');
        });

        botaoRecomecar.on('pointerout', () => {
            botaoRecomecar.setBackgroundColor('#347a43');
        });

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

        botaoMenu.setInteractive({
            useHandCursor: true
        });

        botaoMenu.on('pointerover', () => {
            botaoMenu.setBackgroundColor('#666666');
        });

        botaoMenu.on('pointerout', () => {
            botaoMenu.setBackgroundColor('#444444');
        });

        botaoMenu.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }

    init(data) {
    this.tempoTotal = data.tempoTotal || 0;
}
}
