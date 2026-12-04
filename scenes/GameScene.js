
export default class GameScene extends Phaser.Scene {

    fogo = [];
    arvores = null;
    vidas = 5;
    podePerderVida = true;
    coracoes = [];

    sobreviventes = null;
    totalSobreviventes = 0;
    sobreviventesResgatados = 0;
    sobreviventesEntregues = 0;

    constructor() {
        super('GameScene');
    }

    preload() {

        this.load.image('tree', 'images/arvore.png');
        this.load.image('fire', 'images/fogo.png');
        this.load.image('ground', 'images/chao.png');

        this.load.spritesheet('robot', 'images/robo.png', {
            frameWidth: 300,
            frameHeight: 300
        });

        this.load.image('tent', 'images/tenda.png');
        this.load.image('coracaoCheio', 'images/coracao_cheio.png');
        this.load.image('coracaoVazio', 'images/coracao_vazio.png');
        this.load.image('homem', 'images/homem.png');
        this.load.image('mulher', 'images/mulher.png');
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

        // ZONA DE ENTREGA DA TENDA
        this.zonaTenda = this.add.zone(this.tendaX, this.tendaY, 180, 120);
        this.physics.add.existing(this.zonaTenda, true);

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

        this.arvores = this.physics.add.group();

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
          let arvore = this.arvores.create(x, y, 'tree');

arvore.setScale(0.10);
arvore.setSize(200, 500);

arvore.setImmovable(true);
arvore.body.setAllowGravity(false);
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
                    this.physics.add.staticImage(Fx, Fy, 'fire')
                        .setScale(0.05)
                        .refreshBody()
                );
            }
        }

        // CRIAR SOBREVIVENTES
        this.sobreviventes = this.physics.add.staticGroup();

        let numeroHomens = Phaser.Math.Between(2, 3);
        let numeroMulheres = Phaser.Math.Between(2, 3);

        this.criarSobreviventes('homem', numeroHomens);
        this.criarSobreviventes('mulher', numeroMulheres);

        this.totalSobreviventes = this.sobreviventes.countActive();

        // COLISAO ENTRE PLAYER E ARVORES
        this.physics.add.collider(this.player, this.arvores);

        // PLAYER TOCA NO FOGO
        this.physics.add.overlap(
            this.player,
            this.fogo,
            this.perderVida,
            null,
            this
        );

        // PLAYER RESGATA SOBREVIVENTES
        this.physics.add.overlap(
            this.player,
            this.sobreviventes,
            this.resgatarSobrevivente,
            null,
            this
        );

        // PLAYER ENTREGA SOBREVIVENTES NA TENDA
        this.physics.add.overlap(
            this.player,
            this.zonaTenda,
            this.entregarSobreviventes,
            null,
            this
        );

        // CONTADOR DE SOBREVIVENTES
        this.textoSobreviventes = this.add.text(
            20, 85,
            'Resgatados: 0/' + this.totalSobreviventes,
            {
                fontSize: '22px',
                color: '#ffffff',
                backgroundColor: '#222222',
                padding: 8
            }
        );

        this.textoSobreviventes.setScrollFactor(0);
    }

    // CRIAR HOMENS E MULHERES
    criarSobreviventes(tipo, quantidade) {

        for (let i = 0; i < quantidade; i++) {

            let x;
            let y;
            let posicaoValida = false;
            let tentativas = 0;

            while (!posicaoValida && tentativas < 100) {

                x = Phaser.Math.Between(100, 1100);
                y = Phaser.Math.Between(100, 600);

                posicaoValida = true;

                // VERIFICAR DISTANCIA DA TENDA
                let distanciaTenda = Phaser.Math.Distance.Between(
                    x, y,
                    this.tendaX, this.tendaY
                );

                if (distanciaTenda < 150) {
                    posicaoValida = false;
                }

                // VERIFICAR DISTANCIA DAS ARVORES
                let listaArvores = this.arvores.children.entries;

                for (let j = 0; j < listaArvores.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaArvores[j].x, listaArvores[j].y
                    );

                    if (distancia < 100) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DOS FOGOS
                for (let j = 0; j < this.fogo.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        this.fogo[j].x, this.fogo[j].y
                    );

                    if (distancia < 100) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DOS OUTROS SOBREVIVENTES
                let listaSobreviventes = this.sobreviventes.children.entries;

                for (let j = 0; j < listaSobreviventes.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaSobreviventes[j].x, listaSobreviventes[j].y
                    );

                    if (distancia < 80) {
                        posicaoValida = false;
                        break;
                    }
                }

                tentativas++;
            }

            if (posicaoValida) {

     let pessoa = this.sobreviventes.create(x, y, tipo);

pessoa.setScale(0.10);
pessoa.refreshBody();

pessoa.body.setSize(30, 40);
            }
        }
    }

    // RESGATAR SOBREVIVENTE
    resgatarSobrevivente(player, sobrevivente) {

        sobrevivente.destroy();

        this.sobreviventesResgatados++;

        this.textoSobreviventes.setText(
            'Resgatados: ' + this.sobreviventesResgatados +
            '/' + this.totalSobreviventes
        );

        console.log('Sobrevivente resgatado!');
    }

    // ENTREGAR SOBREVIVENTES
    entregarSobreviventes() {

        if (this.sobreviventesResgatados > 0) {

            this.sobreviventesEntregues += this.sobreviventesResgatados;

            console.log('Sobreviventes entregues: ' + this.sobreviventesEntregues);

            this.sobreviventesResgatados = 0;

            this.textoSobreviventes.setText(
                'Resgatados: 0/' + this.totalSobreviventes +
                ' | Entregues: ' + this.sobreviventesEntregues
            );

            if (this.sobreviventesEntregues === this.totalSobreviventes) {

                this.physics.world.pause();

                this.add.text(640, 360, 'NIVEL CONCLUIDO!', {
                    fontSize: '40px',
                    color: '#ffffff',
                    backgroundColor: '#225522',
                    padding: 15
                }).setOrigin(0.5).setScrollFactor(0);
            }
        }
    }

    update() {

        this.player.setVelocityX(0);
        this.player.setVelocityY(0);

        // ESQUERDA
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-100);
            this.player.anims.play('left', true);
            this.ultimaDirecao = 'left';
        }

        // DIREITA
        if (this.cursors.right.isDown) {
            this.player.setVelocityX(100);
            this.player.anims.play('right', true);
            this.ultimaDirecao = 'right';
        }

        // BAIXO
        if (this.cursors.down.isDown) {
            this.player.setVelocityY(100);
            this.player.anims.play('down', true);
            this.ultimaDirecao = 'down';
        }

        // CIMA
        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-100);
            this.player.anims.play('up', true);
            this.ultimaDirecao = 'up';
        }

        // PARAR ANIMACAO
        if (
            !this.cursors.up.isDown &&
            !this.cursors.down.isDown &&
            !this.cursors.left.isDown &&
            !this.cursors.right.isDown
        ) {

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

    // PERDER VIDA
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
