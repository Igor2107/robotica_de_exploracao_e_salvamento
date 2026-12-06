
export default class GameOverScene extends Phaser.Scene {

    constructor() {
        super('GameOverScene');
    }
    preload() {
    this.load.audio('somGameOver', 'audio/game_over.wav');
}

    create() {

        this.sound.play('somGameOver', {
    volume: 0.7
});

        // FUNDO
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // TITULO GAME OVER
        this.add.text(640, 180, 'GAME OVER', {
            fontSize: '64px',
            color: '#e74c3c',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // MENSAGEM
        this.add.text(
            640,
            270,
            'O teu robo ficou sem vidas!',
            {
                fontSize: '28px',
                color: '#ffffff'
            }
        ).setOrigin(0.5);

        this.add.text(
            640,
            330,
            'A operacao de salvamento falhou.',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        // BOTAO TENTAR NOVAMENTE
        let botaoRecomecar = this.add.text(
            640,
            450,
            'TENTAR NOVAMENTE',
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
            550,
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
}
