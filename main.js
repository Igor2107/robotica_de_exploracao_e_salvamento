import MenuScene from './scenes/MenuScene.js';
import InstructionsScene  from './scenes/InstructionsScene.js';
import GameScene from './scenes/GameScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import VictoryScene from './scenes/VictoryScene.js';

const config = {

    type: Phaser.AUTO,

    width: 1280,
    height: 720,

    parent: 'game',

    backgroundColor: '#14221a',

    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },

    scene: [
        MenuScene,
       
        GameScene,
        GameOverScene,
        InstructionsScene,
        VictoryScene,

    ]

};

const game = new Phaser.Game(config);