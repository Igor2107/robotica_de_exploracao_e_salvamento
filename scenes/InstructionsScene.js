
export default class InstructionsScene extends Phaser.Scene {

    constructor() {
        super('InstructionsScene');
    }

    create() {

        // FUNDO
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // TITULO
        this.add.text(640, 55, 'COMO JOGAR', {
            fontSize: '48px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.add.text(640, 110, 'DISASTER ZONE - OPERACAO DE SALVAMENTO', {
            fontSize: '20px',
            color: '#ffb347'
        }).setOrigin(0.5);

        // CONTROL0S
        this.add.text(100, 170, 'CONTROLOS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        this.add.text(100, 215,
            'W - Mover para cima\n' +
            'A - Mover para a esquerda\n' +
            'S - Mover para baixo\n' +
            'D - Mover para a direita',
            {
                fontSize: '21px',
                color: '#ffffff',
                lineSpacing: 10
            }
        );

        // OBJETIVO
        this.add.text(700, 170, 'OBJETIVO', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        this.add.text(700, 215,
            'Explora as zonas afetadas pelo desastre.\n' +
            'Encontra os sobreviventes e toca neles\n' +
            'para os resgatar.\n' +
            'Leva-os ate a tenda de salvamento.\n' +
            'Entrega todos os sobreviventes para\n' +
            'concluir o nivel.',
            {
                fontSize: '19px',
                color: '#ffffff',
                lineSpacing: 8
            }
        );

        // PERIGOS
        this.add.text(100, 405, 'PERIGOS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        this.add.text(100, 450,
            'Nivel 1: Evita os focos de incendio.\n' +
            'Nivel 2: Evita as armadilhas.\n' +
            'Tens 5 vidas. Cada contacto com um perigo\n' +
            'retira uma vida.',
            {
                fontSize: '19px',
                color: '#ffffff',
                lineSpacing: 10
            }
        );

        // NIVEIS
        this.add.text(700, 405, 'NIVEIS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        this.add.text(700, 450,
            'Nivel 1 - Floresta\n' +
            'Nivel 2 - Cidade\n\n' +
            'Completa as duas operacoes de salvamento!',
            {
                fontSize: '19px',
                color: '#ffffff',
                lineSpacing: 10
            }
        );

        // BOTAO COMEÇAR JOGO
        let botaoJogar = this.add.text(
            640, 610,
            'COMEÇAR JOGO',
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

        botaoJogar.setInteractive({ useHandCursor: true });

        botaoJogar.on('pointerover', () => {
            botaoJogar.setBackgroundColor('#489c59');
        });

        botaoJogar.on('pointerout', () => {
            botaoJogar.setBackgroundColor('#347a43');
        });

        botaoJogar.on('pointerdown', () => {
            this.scene.start('GameScene', {
                nivel: 1,
                vidas: 5
            });
        });

        // BOTAO VOLTAR
        let botaoVoltar = this.add.text(
            640, 680,
            'VOLTAR AO MENU',
            {
                fontSize: '18px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        botaoVoltar.setInteractive({ useHandCursor: true });

        botaoVoltar.on('pointerover', () => {
            botaoVoltar.setColor('#ffb347');
        });

        botaoVoltar.on('pointerout', () => {
            botaoVoltar.setColor('#cccccc');
        });

        botaoVoltar.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
