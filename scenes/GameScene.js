export default class GameScene extends Phaser.Scene {

    
    constructor() {
        super('GameScene');
    }




 preload(){
 this.load.image('tree' , 'images/arvore.png');
 this.load.image('fire' , 'images/fogo.png');
 this.load.image('ground' , 'images/chao.png');
 this.load.spritesheet('robot' , 'images/robo.png' , { frameWidth: 300, frameHeight: 300});
}




create(){
this.add.image(640 , 360 ,'ground');


//criacao do player 
this.player = this.physics.add.sprite(640, 360, 'robot');
this.player.setScale(0.3);
this.player.setCollideWorldBounds(true);

//movimentacao do player
this.anims.create({
    key: 'left',
    frames: this.anims.generateFrameNumbers('robot', { start: 4, end: 7 }),
    frameRate: 10,
    repeat: -1
});

this.anims.create({
    key: 'right',
    frames: this.anims.generateFrameNumbers('robot', { start: 8, end: 11 }),
    frameRate: 10,
    repeat: -1
});


this.anims.create({
    key: 'up',
    frames: this.anims.generateFrameNumbers('robot', { start: 12, end: 15 }),
    frameRate: 10,
    repeat: -1
});


this.anims.create({
    key: 'down',
    frames: this.anims.generateFrameNumbers('robot', { start: 0, end: 3 }),
    frameRate: 10,
    repeat: -1
});

// colocar wasd como teclas de movimento
this.cursors = this.input.keyboard.addKeys({
    up: Phaser.Input.Keyboard.KeyCodes.W,
    down: Phaser.Input.Keyboard.KeyCodes.S,
    left: Phaser.Input.Keyboard.KeyCodes.A,
    right: Phaser.Input.Keyboard.KeyCodes.D
});

}

update(){

    this.player.setVelocityX(0);
    this.player.setVelocityY(0);

// verificar a movimentacao do personagem

// ESQUERDA
if (this.cursors.left.isDown)
{
    this.player.setVelocityX(-160);

    this.player.anims.play('left', true);
}

// DIREITA
if (this.cursors.right.isDown)
{
    this.player.setVelocityX(160);

    this.player.anims.play('right', true);
}

// BAIXO
if (this.cursors.down.isDown)
{
    this.player.setVelocityY(160);

    this.player.anims.play('down', true);
}

// CIMA
if (this.cursors.up.isDown)
{
    this.player.setVelocityY(-160);

    this.player.anims.play('up', true);
}

//Verifica se nenhuma das teclas estao a ser precionadas
if (!this.cursors.up.isDown && !this.cursors.down.isDown && !this.cursors.left.isDown && !this.cursors.right.isDown
){
 
//Coloca o frame da direcao qual ele estava a andar
    this.player.anims.stop();

switch (this.ultimaDirecao) {

    case 'up':
        this.player.setFrame(12);
        break;

    case 'down':
        this.player.setFrame(0);
        break;

    case 'left':
        this.player.setFrame(4);
        break;

    case 'right':
        this.player.setFrame(8);
        break;
}

}

}
}