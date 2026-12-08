// SCENE PRINCIPAL: CONTROLA A JOGABILIDADE DOS DOIS NIVEIS
export default class GameScene extends Phaser.Scene {

    fogo = [];
    armadilhas = [];

    arvores = null;
    carros = null;

    vidas = 5;
    podePerderVida = true;
    coracoes = [];

    nivel = 1;
    nivelEmTransicao = false;

    sobreviventes = null;
    totalSobreviventes = 0;
    sobreviventesResgatados = 0;
    sobreviventesEntregues = 0;

    // CONSTRUTOR DA SCENE
    constructor() {
        super('GameScene');
    }

    // INICIALIZAR OU RECUPERAR OS DADOS DA PARTIDA
    init(data) {
        this.tempoTotal = data.tempoTotal || 0;
        this.nivel = data.nivel || 1;

        this.vidas = data.vidas !== undefined ? data.vidas : 5;
        this.podePerderVida = true;
        this.nivelEmTransicao = false;

        this.coracoes = [];
        this.fogo = [];
        this.armadilhas = [];

        this.arvores = null;
        this.carros = null;

        this.sobreviventes = null;
        this.totalSobreviventes = 0;
        this.sobreviventesResgatados = 0;
        this.sobreviventesEntregues = 0;

        this.ultimaDirecao = 'down';
    }

    // CARREGAR IMAGENS, SPRITES E EFEITOS SONOROS
    preload() {

        this.load.image('tree', 'images/arvore.png');
        this.load.image('fire', 'images/fogo.png');
        this.load.image('ground', 'images/chao.png');

        this.load.image('cidade', 'images/cidade.png');
        this.load.image('carro', 'images/carro.png');
        this.load.image('armadilha', 'images/armadilha.png');

        this.load.spritesheet('robot', 'images/robo.png', {
            frameWidth: 300,
            frameHeight: 300
        });

        this.load.image('tent', 'images/tenda.png');
        this.load.image('coracaoCheio', 'images/coracao_cheio.png');
        this.load.image('coracaoVazio', 'images/coracao_vazio.png');
        this.load.image('homem', 'images/homem.png');
        this.load.image('mulher', 'images/mulher.png');

        this.load.audio('musicaFundo', 'audio/musica_fundo.wav');
        this.load.audio('perderVida', 'audio/perder_vida.wav');
        this.load.audio('somResgate', 'audio/resgatar_pessoa.wav');
    }

    // CRIAR OS ELEMENTOS E CONFIGURAR A JOGABILIDADE
    create() {

        // CONFIGURAR SOM DE RESGATE
        this.somResgate = this.sound.add('somResgate', {
            volume: 0.6
        });

        // CONFIGURAR SOM DE PERDA DE VIDA
        this.somPerderVida = this.sound.add('perderVida', {
            volume: 0.6
        });

        // CRIAR E REPRODUZIR A MUSICA DE FUNDO
        if (!this.musicaFundo) {
            this.musicaFundo = this.sound.add('musicaFundo', {
                loop: true,
                volume: 0.3
            });
        }

        if (!this.musicaFundo.isPlaying) {
            this.musicaFundo.play();
        }

        // CRONOMETRO
        this.textoCronometro = this.add.text(
            20,
            130,
            'Tempo: 00:00',
            {
                fontSize: '22px',
                color: '#ffffff',
                backgroundColor: '#222222',
                padding: 8
            }
        );

        this.textoCronometro.setScrollFactor(0);

        // ESCOLHER O CENARIO CONSOANTE O NIVEL
        if (this.nivel === 1) {

            this.add.image(640, 360, 'ground');

        } else {

            this.add.image(640, 360, 'cidade')
                .setDisplaySize(1280, 720);
        }

        // TEXTO DO NIVEL
        this.add.text(700, 20, 'Nivel ' + this.nivel, {
            fontSize: '24px',
            color: '#ffffff',
            backgroundColor: '#222222',
            padding: 8
        }).setScrollFactor(0);

        // CRIACAO DO PLAYER
        this.player = this.physics.add.sprite(0, 680, 'robot');

        this.player.setScale(0.3);
        this.player.setSize(200, 200);
        this.player.setCollideWorldBounds(true);

        // CRIACAO DA TENDA
        this.tendaX = 1160;
        this.tendaY = 70;

        this.add.image(this.tendaX, this.tendaY, 'tent')
            .setScale(0.15);

        // ZONA DE ENTREGA DA TENDA
        this.zonaTenda = this.add.zone(
            this.tendaX,
            this.tendaY,
            180,
            120
        );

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
        if (!this.anims.exists('left')) {

            this.anims.create({
                key: 'left',
                frames: this.anims.generateFrameNumbers('robot', {
                    start: 4,
                    end: 7
                }),
                frameRate: 10,
                repeat: -1
            });

            this.anims.create({
                key: 'right',
                frames: this.anims.generateFrameNumbers('robot', {
                    start: 8,
                    end: 11
                }),
                frameRate: 10,
                repeat: -1
            });

            this.anims.create({
                key: 'up',
                frames: this.anims.generateFrameNumbers('robot', {
                    start: 12,
                    end: 15
                }),
                frameRate: 10,
                repeat: -1
            });

            this.anims.create({
                key: 'down',
                frames: this.anims.generateFrameNumbers('robot', {
                    start: 0,
                    end: 3
                }),
                frameRate: 10,
                repeat: -1
            });
        }

        // TECLAS WASD
        this.cursors = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        // CRIAR GRUPOS DE OBSTACULOS
        this.arvores = this.physics.add.group();
        this.carros = this.physics.add.group();

        // CRIAR OBSTACULOS CONSOANTE O NIVEL
        if (this.nivel === 1) {

            this.criarArvores();

        } else {

            this.criarCarros();
        }

        // CRIAR PERIGOS CONSOANTE O NIVEL
        this.criarPerigos();

        // CRIAR SOBREVIVENTES
        this.sobreviventes = this.physics.add.staticGroup();

        let numeroHomens = Phaser.Math.Between(2, 3);
        let numeroMulheres = Phaser.Math.Between(2, 3);

        this.criarSobreviventes('homem', numeroHomens);
        this.criarSobreviventes('mulher', numeroMulheres);

        this.totalSobreviventes = this.sobreviventes.countActive();

        // COLISAO ENTRE PLAYER E ARVORES
        this.physics.add.collider(this.player, this.arvores);

        // COLISAO ENTRE PLAYER E CARROS
        this.physics.add.collider(this.player, this.carros);

        // PLAYER TOCA NUM PERIGO
        this.physics.add.overlap(
            this.player,
            this.perigos,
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
            300,
            20,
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

    // CRIAR AS ARVORES DO NIVEL 1
    criarArvores() {

        let numeroArvores = Phaser.Math.Between(5, 10);

        for (let i = 0; i < numeroArvores; i++) {

            let x;
            let y;
            let posicaoValida = false;
            let tentativas = 0;

            // PROCURAR UMA POSICAO VALIDA PARA CADA ARVORE
            while (!posicaoValida && tentativas < 100) {

                x = Phaser.Math.Between(100, 1100);
                y = Phaser.Math.Between(100, 600);

                let distanciaTenda = Phaser.Math.Distance.Between(
                    x, y,
                    this.tendaX, this.tendaY
                );

                posicaoValida = distanciaTenda >= 150;

                // EVITAR OUTRAS ARVORES
                let listaArvores = this.arvores.children.entries;

                for (let j = 0; j < listaArvores.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaArvores[j].x,
                        listaArvores[j].y
                    );

                    if (distancia < 120) {
                        posicaoValida = false;
                        break;
                    }
                }

                tentativas++;
            }

            // CRIAR A ARVORE SE A POSICAO FOR VALIDA
            if (posicaoValida) {

                let arvore = this.arvores.create(x, y, 'tree');

                arvore.setScale(0.10);
                arvore.setSize(200, 500);
                arvore.setImmovable(true);
                arvore.body.setAllowGravity(false);
            }
        }
    }

    // CRIAR OS CARROS DO NIVEL 2
    criarCarros() {

        let posicoesCarros = [
            { x: 350, y: 220 },
            { x: 850, y: 500 },
            { x: 1050, y: 250 }
        ];

        for (let i = 0; i < posicoesCarros.length; i++) {

            let carro = this.carros.create(
                posicoesCarros[i].x,
                posicoesCarros[i].y,
                'carro'
            );

            carro.setScale(0.07);

            // HITBOX DO CARRO
            carro.body.setSize(100 / carro.scaleX, 50 / carro.scaleY);

            carro.setImmovable(true);
            carro.body.setAllowGravity(false);
        }
    }

    // CRIAR OS PERIGOS DO NIVEL ATUAL
    criarPerigos() {

        this.perigos = [];

        let numeroPerigos = Phaser.Math.Between(8, 15);

        let imagemPerigo;
        let escalaPerigo;

        // ESCOLHER O TIPO DE PERIGO CONSOANTE O NIVEL
        if (this.nivel === 1) {

            imagemPerigo = 'fire';
            escalaPerigo = 0.05;

        } else {

            imagemPerigo = 'armadilha';
            escalaPerigo = 0.08;
        }

        for (let i = 0; i < numeroPerigos; i++) {

            let x;
            let y;
            let posicaoValida = false;
            let tentativas = 0;

            // PROCURAR UMA POSICAO VALIDA PARA O PERIGO
            while (!posicaoValida && tentativas < 100) {

                x = Phaser.Math.Between(100, 1100);
                y = Phaser.Math.Between(100, 600);

                posicaoValida = true;

                // VERIFICAR DISTANCIA ENTRE PERIGOS
                for (let j = 0; j < this.perigos.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        this.perigos[j].x,
                        this.perigos[j].y
                    );

                    if (distancia < 150) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DAS ARVORES
                let listaArvores = this.arvores.children.entries;

                for (let j = 0; j < listaArvores.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaArvores[j].x,
                        listaArvores[j].y
                    );

                    if (distancia < 150) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DOS CARROS
                let listaCarros = this.carros.children.entries;

                for (let j = 0; j < listaCarros.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaCarros[j].x,
                        listaCarros[j].y
                    );

                    if (distancia < 220) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DA TENDA
                let distanciaTenda = Phaser.Math.Distance.Between(
                    x, y,
                    this.tendaX,
                    this.tendaY
                );

                if (distanciaTenda < 150) {
                    posicaoValida = false;
                }

                tentativas++;
            }

            // CRIAR O PERIGO SE A POSICAO FOR VALIDA
            if (posicaoValida) {

                let perigo = this.physics.add.staticImage(
                    x,
                    y,
                    imagemPerigo
                );

                perigo.setScale(escalaPerigo);

                // ATUALIZAR O CORPO ESTATICO
                perigo.refreshBody();

                // DEFINIR HITBOX DO PERIGO
                perigo.body.setSize(45, 45);

                this.perigos.push(perigo);
            }
        }
    }

    // CRIAR HOMENS E MULHERES EM POSICOES ALEATORIAS
    criarSobreviventes(tipo, quantidade) {

        for (let i = 0; i < quantidade; i++) {

            let x;
            let y;
            let posicaoValida = false;
            let tentativas = 0;

            // PROCURAR UMA POSICAO VALIDA PARA CADA SOBREVIVENTE
            while (!posicaoValida && tentativas < 100) {

                x = Phaser.Math.Between(100, 1100);
                y = Phaser.Math.Between(100, 600);

                posicaoValida = true;

                // VERIFICAR DISTANCIA DA TENDA
                let distanciaTenda = Phaser.Math.Distance.Between(
                    x, y,
                    this.tendaX,
                    this.tendaY
                );

                if (distanciaTenda < 150) {
                    posicaoValida = false;
                }

                // VERIFICAR DISTANCIA DAS ARVORES
                let listaArvores = this.arvores.children.entries;

                for (let j = 0; j < listaArvores.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaArvores[j].x,
                        listaArvores[j].y
                    );

                    if (distancia < 100) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DOS CARROS
                let listaCarros = this.carros.children.entries;

                for (let j = 0; j < listaCarros.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        listaCarros[j].x,
                        listaCarros[j].y
                    );

                    if (distancia < 100) {
                        posicaoValida = false;
                        break;
                    }
                }

                // VERIFICAR DISTANCIA DOS PERIGOS
                for (let j = 0; j < this.perigos.length; j++) {

                    let distancia = Phaser.Math.Distance.Between(
                        x, y,
                        this.perigos[j].x,
                        this.perigos[j].y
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
                        listaSobreviventes[j].x,
                        listaSobreviventes[j].y
                    );

                    if (distancia < 80) {
                        posicaoValida = false;
                        break;
                    }
                }

                tentativas++;
            }

            // CRIAR O SOBREVIVENTE SE A POSICAO FOR VALIDA
            if (posicaoValida) {

                let pessoa = this.sobreviventes.create(
                    x, y, tipo
                );

                pessoa.setScale(0.10);
                pessoa.refreshBody();
                pessoa.body.setSize(30, 40);
            }
        }
    }

    // RESGATAR SOBREVIVENTE
    // REMOVER O SOBREVIVENTE E ATUALIZAR O CONTADOR
    resgatarSobrevivente(player, sobrevivente) {

        sobrevivente.destroy();
        this.somResgate.play();

        this.sobreviventesResgatados++;

        this.textoSobreviventes.setText(
            'Resgatados: ' + this.sobreviventesResgatados +
            '/' + this.totalSobreviventes
        );

        console.log('Sobrevivente resgatado!');
    }

    // ENTREGAR NA TENDA OS SOBREVIVENTES RESGATADOS
    entregarSobreviventes() {

        if (
            this.sobreviventesResgatados > 0 &&
            !this.nivelEmTransicao
        ) {

            this.sobreviventesEntregues += this.sobreviventesResgatados;

            console.log(
                'Sobreviventes entregues: ' +
                this.sobreviventesEntregues
            );

            this.sobreviventesResgatados = 0;

            this.textoSobreviventes.setText(
                'Resgatados: 0/' + this.totalSobreviventes +
                ' | Entregues: ' + this.sobreviventesEntregues
            );

            // VERIFICAR SE TODOS FORAM ENTREGUES
            if (this.sobreviventesEntregues === this.totalSobreviventes) {

                this.nivelEmTransicao = true;

                this.physics.world.pause();

                if (this.nivel === 1) {

                    // ECRA DE TRANSICAO PARA O NIVEL 2
                    this.mostrarTransicaoNivel();

                } else {

                    // INICIAR A SCENE DE VITORIA
                    this.scene.start('VictoryScene', {
                        tempoTotal: this.tempoTotal
                    });

                }
            }
        }
    }

    // MOSTRAR O ECRA DE TRANSICAO ENTRE OS DOIS NIVEIS
    mostrarTransicaoNivel() {

        this.add.rectangle(
            640, 360,
            1280, 720,
            0x000000,
            0.85
        ).setScrollFactor(0).setDepth(100);

        this.add.text(
            640,
            270,
            'NIVEL 1 CONCLUIDO!',
            {
                fontSize: '42px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        )
            .setOrigin(0.5)
            .setScrollFactor(0)
            .setDepth(101);

        this.add.text(
            640,
            360,
            'PREPARA-TE PARA A CIDADE',
            {
                fontSize: '32px',
                color: '#ffcc55',
                fontStyle: 'bold'
            }
        )
            .setOrigin(0.5)
            .setScrollFactor(0)
            .setDepth(101);

        this.add.text(
            640,
            430,
            'Nova zona de salvamento: evita as armadilhas!',
            {
                fontSize: '21px',
                color: '#ffffff'
            }
        )
            .setOrigin(0.5)
            .setScrollFactor(0)
            .setDepth(101);

        // AGUARDAR 3 SEGUNDOS E INICIAR O NIVEL 2
        this.time.delayedCall(3000, () => {

            this.scene.restart({
                nivel: 2,
                vidas: this.vidas,
                tempoTotal: this.tempoTotal
            });

        });
    }

    // ATUALIZAR O CRONOMETRO E O MOVIMENTO DO ROBO A CADA FRAME
    update(time, delta) {

        if (this.nivelEmTransicao) {
            return;
        }

        // ATUALIZAR CRONOMETRO
        this.tempoTotal += delta / 1000;

        let minutos = Math.floor(this.tempoTotal / 60);
        let segundos = Math.floor(this.tempoTotal % 60);

        let tempoFormatado =
            String(minutos).padStart(2, '0') + ':' +
            String(segundos).padStart(2, '0');

        this.textoCronometro.setText('Tempo: ' + tempoFormatado);

        this.player.setVelocityX(0);
        this.player.setVelocityY(0);

        // MOVIMENTO PARA A ESQUERDA
        if (this.cursors.left.isDown) {

            this.player.setVelocityX(-100);
            this.player.anims.play('left', true);
            this.ultimaDirecao = 'left';
        }

        // MOVIMENTO PARA A DIREITA
        if (this.cursors.right.isDown) {

            this.player.setVelocityX(100);
            this.player.anims.play('right', true);
            this.ultimaDirecao = 'right';
        }

        // MOVIMENTO PARA BAIXO
        if (this.cursors.down.isDown) {

            this.player.setVelocityY(100);
            this.player.anims.play('down', true);
            this.ultimaDirecao = 'down';
        }

        // MOVIMENTO PARA CIMA
        if (this.cursors.up.isDown) {

            this.player.setVelocityY(-100);
            this.player.anims.play('up', true);
            this.ultimaDirecao = 'up';
        }

        // PARAR ANIMACAO QUANDO O ROBO NAO SE MOVE
        if (
            !this.cursors.up.isDown &&
            !this.cursors.down.isDown &&
            !this.cursors.left.isDown &&
            !this.cursors.right.isDown
        ) {

            this.player.anims.stop();

            // MANTER O SPRITE VIRADO PARA A ULTIMA DIRECAO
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
    // REDUZIR UMA VIDA QUANDO O ROBO TOCA NUM PERIGO
    perderVida() {

        if (this.podePerderVida && this.vidas > 0) {

            this.vidas--;
            this.somPerderVida.play();

            this.coracoes[this.vidas].setTexture('coracaoVazio');

            this.podePerderVida = false;

            console.log('Vidas restantes: ' + this.vidas);

            // ESPERAR 1,5 SEGUNDOS ANTES DE PERMITIR PERDER OUTRA VIDA
            this.time.delayedCall(1500, () => {
                this.podePerderVida = true;
            });

            // VERIFICAR SE O JOGADOR FICOU SEM VIDAS
            if (this.vidas <= 0) {
                this.scene.start('GameOverScene');
            }
        }
    }
}