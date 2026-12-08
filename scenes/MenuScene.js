// SCENE DO MENU PRINCIPAL DO JOGO
export default class MenuScene extends Phaser.Scene {

    // CONSTRUTOR DA SCENE
    constructor() {
        super('MenuScene');
    }

    // CRIAR OS ELEMENTOS DO MENU
    create() {

        // DEFINIR A COR DE FUNDO
        this.cameras.main.setBackgroundColor('#14221a');

        // TITULO PRINCIPAL DO JOGO
        this.add.text(640, 180, 'DISASTER ZONE', {
            fontSize: '64px',
            color: '#e94b23',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // SUBTITULO DO JOGO
        this.add.text(640, 250, 'RESCUE OPERATION', {
            fontSize: '24px',
            color: '#f5b642'
        }).setOrigin(0.5);

        // BOTAO PLAY
        const play = this.add.text(640, 400, 'PLAY', {
            fontSize: '32px',
            color: '#ffffff',
            backgroundColor: '#e58a22',
            padding: {
                x: 50,
                y: 15
            }
        }).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        play.setInteractive({ useHandCursor: true });

        // INICIAR O JOGO AO CLICAR NO BOTAO
        play.on('pointerdown', () => {
            this.scene.start('GameScene');
        });

        // BOTAO INSTRUCTIONS
        const instructions = this.add.text(640, 490, 'INSTRUCTIONS', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        instructions.setInteractive({ useHandCursor: true });

        // ABRIR A SCENE DAS INSTRUCOES
        instructions.on('pointerdown', () => {
            this.scene.start('InstructionsScene');
        });

        // BOTAO CREDITS
        const credits = this.add.text(640, 550, 'CREDITS', {
            fontSize: '24px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        credits.setInteractive({ useHandCursor: true });

        // MOSTRAR OS CREDITOS NA CONSOLA
        credits.on('pointerdown', () => {
            console.log('Creditos');
        });
    }
}