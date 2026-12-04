export default class GameScene extends Phaser.Scene {

fogo = [];
arvores = null;
vidas = 5;
podePerderVida = true;
coracoes = [];

    constructor() {
        super('GameScene');
    }





 preload(){
 this.load.image('tree' , 'images/arvore.png');
 this.load.image('fire' , 'images/fogo.png');
 this.load.image('ground' , 'images/chao.png');
 this.load.spritesheet('robot' , 'images/robo.png' , { frameWidth: 300, frameHeight: 300});
 this.load.image('tent', 'images/tenda.png');
 this.load.image('coracaoCheio', 'images/coracao_cheio.png');
this.load.image('coracaoVazio', 'images/coracao_vazio.png');



}





create() {

    this.add.image(640, 360, 'ground');

    // CRIACAO DO PLAYER
    this.player = this.physics.add.sprite(0, 680, 'robot');
    this.player.setScale(0.3);
    this.player.setSize(200, 200);
    this.player.setCollideWorldBounds(true);

    // CRIACAO DA TENDA
    this.tendaX = 1160;
    this.tendaY = 70;
    this.add.image(this.tendaX, this.tendaY, 'tent').setScale(0.15);

    // CRIAR HUD DAS VIDAS
for (let i = 0; i < this.vidas; i++) {

    let coracao = this.add.image(
        40 + (i * 45),
        40,
        'coracaoCheio'
    );

    coracao.setScale(0.04);
    coracao.setScrollFactor(0);

    this.coracoes.push(coracao);
}

    // ANIMACOES DO PLAYER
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

    // TECLAS WASD
    this.cursors = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D
    });

    // COLOCAR ARVORES ALEATORIAS NO MAPA
    let numeroArvores = Phaser.Math.Between(5, 10);
    this.arvores = this.physics.add.staticGroup();

    for (let i = 0; i < numeroArvores; i++) {

        let x;
        let y;
        let posicaoValida = false;
        let tentativas = 0;

        while (!posicaoValida && tentativas < 100) {

            x = Phaser.Math.Between(100, 1100);
            y = Phaser.Math.Between(100, 600);

            let distanciaTenda_A = Phaser.Math.Distance.Between(
                x, y,
                this.tendaX, this.tendaY
            );

            posicaoValida = distanciaTenda_A >= 150;

            tentativas++;
        }

        if (posicaoValida) {
            this.arvores.create(x, y, 'tree')
                .setScale(0.10)
                .setSize(30, 100)
                .refreshBody();
        }
    }

    // COLOCAR FOGOS ALEATORIOS NO MAPA
    let numeroFogos = Phaser.Math.Between(8, 15);

    this.fogo = [];

    for (let i = 0; i < numeroFogos; i++) {

        let Fx;
        let Fy;
        let posicaoValida = false;
        let tentativas = 0;

        while (!posicaoValida && tentativas < 100) {

            Fx = Phaser.Math.Between(100, 1100);
            Fy = Phaser.Math.Between(100, 600);

            posicaoValida = true;

            // VERIFICAR DISTANCIA ENTRE FOGOS
            for (let j = 0; j < this.fogo.length; j++) {

                let distancia = Phaser.Math.Distance.Between(
                    Fx, Fy,
                    this.fogo[j].x, this.fogo[j].y
                );

                if (distancia < 150) {
                    posicaoValida = false;
                    break;
                }
            }

            // VERIFICAR DISTANCIA ENTRE FOGOS E ARVORES
            let listaArvores = this.arvores.children.entries;

            for (let j = 0; j < listaArvores.length; j++) {

                let distancia = Phaser.Math.Distance.Between(
                    Fx, Fy,
                    listaArvores[j].x, listaArvores[j].y
                );

                if (distancia < 150) {
                    posicaoValida = false;
                    break;
                }
            }

            // VERIFICAR DISTANCIA ENTRE FOGOS E TENDA
            let distanciaTenda_F = Phaser.Math.Distance.Between(
                Fx, Fy,
                this.tendaX, this.tendaY
            );

            if (distanciaTenda_F < 150) {
                posicaoValida = false;
            }

            tentativas++;
        }

        if (posicaoValida) {
            this.fogo.push(
                this.physics.add.staticImage(Fx, Fy, 'fire').setScale(0.05).refreshBody()
            );
        }
    }

    // COLISAO ENTRE PLAYER E ARVORES
    this.physics.add.collider(this.player, this.arvores);

    this.physics.add.overlap(
    this.player,
    this.fogo,
    this.perderVida,
    null,
    this
);
}


update(){

    this.player.setVelocityX(0);
    this.player.setVelocityY(0);


// verificar a movimentacao do personagem

// ESQUERDA
if (this.cursors.left.isDown)
{
    this.player.setVelocityX(-100);

    this.player.anims.play('left', true);
}

// DIREITA
if (this.cursors.right.isDown)
{
    this.player.setVelocityX(100);

    this.player.anims.play('right', true);
}

// BAIXO
if (this.cursors.down.isDown)
{
    this.player.setVelocityY(100);

    this.player.anims.play('down', true);
}

// CIMA
if (this.cursors.up.isDown)
{
    this.player.setVelocityY(-100);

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
perderVida() {

    if (this.podePerderVida && this.vidas > 0) {

        this.vidas--;

        this.coracoes[this.vidas].setTexture('coracaoVazio');

        this.podePerderVida = false;

        console.log('Vidas restantes: ' + this.vidas);

        this.time.delayedCall(1500, () => {
            this.podePerderVida = true;
        });

        if (this.vidas <= 0) {
            this.scene.start('GameOverScene');
        }
    }
}
}