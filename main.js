// IMPORTAR AS SCENES DO JOGO
import MenuScene from './scenes/MenuScene.js';
import InstructionsScene from './scenes/InstructionsScene.js';
import GameScene from './scenes/GameScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import VictoryScene from './scenes/VictoryScene.js';

// CONFIGURACAO PRINCIPAL DO PHASER
const config = {

    // DEFINIR O MOTOR DE RENDERIZACAO
    type: Phaser.AUTO,

    // DEFINIR A RESOLUCAO DO JOGO
    width: 1280,
    height: 720,

    // ELEMENTO HTML ONDE O JOGO SERA INSERIDO
    parent: 'game',

    // COR DE FUNDO
    backgroundColor: '#14221a',

    // CONFIGURACAO DA FISICA
    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },

    // REGISTAR AS SCENES DO JOGO
    scene: [
        MenuScene,
        GameScene,
        GameOverScene,
        InstructionsScene,
        VictoryScene
    ]
};

// CRIAR A INSTANCIA DO JOGO COM A CONFIGURACAO DEFINIDA
const game = new Phaser.Game(config);