
export default class GameOverScene extends Phaser.Scene {

    // CONSTRUTOR DA SCENE GAME OVER
    constructor() {
        super('GameOverScene');
    }

    // CARREGAR O EFEITO SONORO DE GAME OVER
    preload() {
        this.load.audio('somGameOver', 'audio/game_over.wav');
    }

    // CRIAR OS ELEMENTOS DO ECRA GAME OVER
    create() {

        // REPRODUZIR O SOM DE GAME OVER
        this.sound.play('somGameOver', {
            volume: 0.7
        });

        // CRIAR O FUNDO DO ECRA
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // CRIAR O TITULO GAME OVER
        this.add.text(640, 180, 'GAME OVER', {
            fontSize: '64px',
            color: '#e74c3c',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // MOSTRAR MENSAGEM DE FALTA DE VIDAS
        this.add.text(
            640,
            270,
            'O teu robo ficou sem vidas!',
            {
                fontSize: '28px',
                color: '#ffffff'
            }
        ).setOrigin(0.5);

        // MOSTRAR MENSAGEM DE FALHA DA OPERACAO
        this.add.text(
            640,
            330,
            'A operacao de salvamento falhou.',
            {
                fontSize: '22px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        // CRIAR BOTAO PARA TENTAR NOVAMENTE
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

        // PERMITIR INTERACAO COM O BOTAO
        botaoRecomecar.setInteractive({
            useHandCursor: true
        });

        // ALTERAR A COR DO BOTAO QUANDO O RATO PASSA POR CIMA
        botaoRecomecar.on('pointerover', () => {
            botaoRecomecar.setBackgroundColor('#489c59');
        });

        // RESTAURAR A COR ORIGINAL DO BOTAO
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

        // CRIAR BOTAO PARA VOLTAR AO MENU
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

        // PERMITIR INTERACAO COM O BOTAO
        botaoMenu.setInteractive({
            useHandCursor: true
        });

        // ALTERAR A COR DO BOTAO QUANDO O RATO PASSA POR CIMA
        botaoMenu.on('pointerover', () => {
            botaoMenu.setBackgroundColor('#666666');
        });

        // RESTAURAR A COR ORIGINAL DO BOTAO
        botaoMenu.on('pointerout', () => {
            botaoMenu.setBackgroundColor('#444444');
        });

        // VOLTAR AO MENU PRINCIPAL AO CLICAR
        botaoMenu.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
