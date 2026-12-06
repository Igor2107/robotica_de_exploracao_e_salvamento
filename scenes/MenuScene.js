
export default class MenuScene extends Phaser.Scene {

    constructor() {
        super('MenuScene');
    }

    create() {

        // Fundo
        this.cameras.main.setBackgroundColor('#14221a');

        // Titulo
        this.add.text(640, 180, 'DISASTER ZONE', {
            fontSize: '64px',
            color: '#e94b23',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Subtitulo
        this.add.text(640, 250, 'RESCUE OPERATION', {
            fontSize: '24px',
            color: '#f5b642'
        }).setOrigin(0.5);

        // Botao PLAY
        const play = this.add.text(640, 400, 'PLAY', {
            fontSize: '32px',
            color: '#ffffff',
            backgroundColor: '#e58a22',
            padding: {
                x: 50,
                y: 15
            }
        }).setOrigin(0.5);

        play.setInteractive({ useHandCursor: true });

        play.on('pointerdown', () => {
             this.scene.start('GameScene');
        });

        // Botao INSTRUCTIONS
        const instructions = this.add.text(640, 490, 'INSTRUCTIONS', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);

        instructions.setInteractive({ useHandCursor: true });

        instructions.on('pointerdown', () => {
            this.scene.start('InstructionsScene');
        });

        // Botao CREDITS
        const credits = this.add.text(640, 550, 'CREDITS', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);

        credits.setInteractive({ useHandCursor: true });

        credits.on('pointerdown', () => {
            console.log('Creditos');
        });

    }
}
