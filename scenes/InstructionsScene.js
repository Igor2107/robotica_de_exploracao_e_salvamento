// SCENE DAS INSTRUCOES DO JOGO
export default class InstructionsScene extends Phaser.Scene {

    // CONSTRUTOR DA SCENE
    constructor() {
        super('InstructionsScene');
    }

    // CRIAR O ECRA DE INSTRUCOES
    create() {

        // FUNDO
        this.add.rectangle(
            640, 360,
            1280, 720,
            0x14221a
        );

        // TITULO PRINCIPAL
        this.add.text(640, 55, 'COMO JOGAR', {
            fontSize: '48px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // NOME DO JOGO
        this.add.text(640, 110, 'DISASTER ZONE - OPERACAO DE SALVAMENTO', {
            fontSize: '20px',
            color: '#ffb347'
        }).setOrigin(0.5);

        // SECAO DOS CONTROLOS
        this.add.text(100, 170, 'CONTROLOS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        // EXPLICACAO DAS TECLAS DE MOVIMENTO
        this.add.text(
            100,
            215,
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

        // SECAO DO OBJETIVO
        this.add.text(700, 170, 'OBJETIVO', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        // EXPLICACAO DO OBJETIVO DO JOGO
        this.add.text(
            700,
            215,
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

        // SECAO DOS PERIGOS
        this.add.text(100, 405, 'PERIGOS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        // EXPLICACAO DOS PERIGOS E DAS VIDAS
        this.add.text(
            100,
            450,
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

        // SECAO DOS NIVEIS
        this.add.text(700, 405, 'NIVEIS', {
            fontSize: '28px',
            color: '#ffb347',
            fontStyle: 'bold'
        });

        // INFORMACAO SOBRE OS DOIS NIVEIS
        this.add.text(
            700,
            450,
            'Nivel 1 - Floresta\n' +
            'Nivel 2 - Cidade\n\n' +
            'Completa as duas operacoes de salvamento!',
            {
                fontSize: '19px',
                color: '#ffffff',
                lineSpacing: 10
            }
        );

        // BOTAO PARA COMECAR O JOGO
        let botaoJogar = this.add.text(
            640,
            610,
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

        // PERMITIR INTERACAO COM O BOTAO
        botaoJogar.setInteractive({ useHandCursor: true });

        // ALTERAR A COR QUANDO O RATO PASSA POR CIMA
        botaoJogar.on('pointerover', () => {
            botaoJogar.setBackgroundColor('#489c59');
        });

        // RESTAURAR A COR QUANDO O RATO SAI
        botaoJogar.on('pointerout', () => {
            botaoJogar.setBackgroundColor('#347a43');
        });

        // INICIAR O JOGO AO CLICAR NO BOTAO
        botaoJogar.on('pointerdown', () => {
            this.scene.start('GameScene', {
                nivel: 1,
                vidas: 5
            });
        });

        // BOTAO PARA VOLTAR AO MENU
        let botaoVoltar = this.add.text(
            640,
            680,
            'VOLTAR AO MENU',
            {
                fontSize: '18px',
                color: '#cccccc'
            }
        ).setOrigin(0.5);

        // PERMITIR INTERACAO COM O BOTAO
        botaoVoltar.setInteractive({ useHandCursor: true });

        // ALTERAR A COR QUANDO O RATO PASSA POR CIMA
        botaoVoltar.on('pointerover', () => {
            botaoVoltar.setColor('#ffb347');
        });

        // RESTAURAR A COR QUANDO O RATO SAI
        botaoVoltar.on('pointerout', () => {
            botaoVoltar.setColor('#cccccc');
        });

        // VOLTAR AO MENU PRINCIPAL AO CLICAR
        botaoVoltar.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}