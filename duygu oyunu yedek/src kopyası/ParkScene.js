class ParkScene extends Phaser.Scene {
    constructor() {
        super('ParkScene');
    }

    preload() {
        this.load.image('parkBG', 'assets kopyası/park_bg_1778831546526.png');
        this.load.image('cocuk', 'assets kopyası/cocuk_uzgun_1778831636070.png');
        this.load.image('mutluCocuk', 'assets kopyası/cocuk_mutlu_1778831651526.png');
        this.load.image('yardimci', 'assets kopyası/yardimci_karakter_1778831725775.png');
        this.load.image('oyuncakAyi', 'assets kopyası/oyuncak_ayi_1778831741712.png');
        this.load.image('btnMutlu', 'assets kopyası/buton_mutlu_1778831772499.png');
        this.load.image('btnUzgun', 'assets kopyası/buton_uzgun_1778831790879.png');
    }

    create() {
        this.add.image(400, 300, 'parkBG')
            .setDisplaySize(800, 600)
            .setDepth(0);

        // Generate Textures for Effects
        this.generateTextures();
        this.createClouds();

        this.char = this.add.image(400, 500, 'cocuk')
            .setDisplaySize(180, 220)
            .setDepth(50)
            .setOrigin(0.5, 1);

        this.dialogBox = this.add.rectangle(400, 100, 650, 100, 0x000000, 0.7)
            .setDepth(100);

        this.message = this.add.text(
            400,
            100,
            'Merhaba! Bugün parkta biraz yalnız hissediyorum...',
            {
                fontSize: '22px',
                fill: '#fff',
                align: 'center',
                wordWrap: { width: 600 }
            }
        ).setOrigin(0.5).setDepth(101);

        this.happyBtn = this.add.image(220, 530, 'btnMutlu')
            .setDisplaySize(110, 110)
            .setInteractive({ useHandCursor: true })
            .setVisible(false)
            .setDepth(110);

        this.sadBtn = this.add.image(580, 530, 'btnUzgun')
            .setDisplaySize(110, 110)
            .setInteractive({ useHandCursor: true })
            .setVisible(false)
            .setDepth(110);

        this.time.delayedCall(2500, () => {
            this.message.setText('Sence şu an ne hissediyor olabilirim?');
            this.happyBtn.setVisible(true);
            this.sadBtn.setVisible(true);
            
            // Pop in animation for buttons
            this.tweens.add({ targets: [this.happyBtn, this.sadBtn], scale: {from: 0, to: 1}, duration: 500, ease: 'Back.easeOut' });
        });

        this.happyBtn.on('pointerdown', () => this.handleChoice('mutlu'));
        this.sadBtn.on('pointerdown', () => this.handleChoice('uzgun'));
    }

    generateTextures() {
        // Kalp Texture (kırmızı dairelerden kalp benzeri şekil)
        let gfxHeart = this.make.graphics({x:0, y:0, add:false});
        gfxHeart.fillStyle(0xff3366, 1);
        gfxHeart.fillCircle(10, 10, 8);
        gfxHeart.fillCircle(20, 10, 8);
        gfxHeart.fillTriangle(2, 12, 28, 12, 15, 26);
        gfxHeart.generateTexture('heartParticle', 30, 30);

        // Bulut Texture
        let gfxCloud = this.make.graphics({x:0, y:0, add:false});
        gfxCloud.fillStyle(0xffffff, 0.6);
        gfxCloud.fillCircle(20, 25, 20);
        gfxCloud.fillCircle(45, 20, 25);
        gfxCloud.fillCircle(70, 25, 20);
        gfxCloud.generateTexture('cloudObj', 90, 50);
    }

    createClouds() {
        for(let i=0; i<4; i++) {
            let cloud = this.add.image(Phaser.Math.Between(0, 800), Phaser.Math.Between(30, 150), 'cloudObj')
                .setDepth(5).setScale(Phaser.Math.FloatBetween(0.8, 1.4));
            
            this.tweens.add({
                targets: cloud,
                x: 900,
                duration: Phaser.Math.Between(20000, 35000),
                repeat: -1,
                onRepeat: () => {
                    cloud.x = -100;
                    cloud.y = Phaser.Math.Between(30, 150);
                }
            });
        }
    }

    handleChoice(secim) {
        if (secim === 'uzgun') {
            this.happyBtn.destroy();
            this.sadBtn.destroy();

            this.message.setText('Evet, biraz üzgünüm... Bak, biri bana yardım etmeye geliyor!');

            this.showTeddyBearScene();
        } else {
            this.message.setText('Şu an pek mutlu değilim... Bir daha bakmak ister misin?');

            this.tweens.add({
                targets: this.char,
                x: '+=10',
                duration: 100,
                yoyo: true,
                repeat: 2
            });
        }
    }

    showTeddyBearScene() {
        // Yardımcı kişi soldan gelsin
        this.helper = this.add.image(-100, 500, 'yardimci')
            .setDisplaySize(170, 220)
            .setDepth(60)
            .setOrigin(0.5, 1);

        this.tweens.add({
            targets: this.helper,
            x: 220,
            duration: 2000,
            ease: 'Power2',
            onComplete: () => {
                this.giveTeddyBear();
            }
        });
    }

    giveTeddyBear() {
        this.message.setText('Oyuncak ayı geldi! Artık kendimi daha iyi hissediyorum.');

        this.teddy = this.add.image(220, 430, 'oyuncakAyi')
            .setDisplaySize(90, 90)
            .setDepth(70)
            .setAlpha(0);

        this.tweens.add({
            targets: this.teddy,
            alpha: 1,
            x: 360,
            y: 430,
            duration: 1200,
            ease: 'Sine.easeInOut',
            onComplete: () => {
                this.makeChildHappy();
            }
        });
    }

    makeChildHappy() {
        this.char.setTexture('mutluCocuk');
        this.message.setText('Sarılınca ve destek görünce daha mutlu hissedebiliriz!');

        // Kalp parçacıkları patlaması
        let particles = this.add.particles('heartParticle');
        let emitter = particles.createEmitter({
            x: this.char.x,
            y: this.char.y - 100,
            speed: { min: -150, max: 150 },
            angle: { min: 200, max: 340 },
            scale: { start: 0.8, end: 0 },
            lifespan: 2000,
            quantity: 1,
            frequency: -1, 
            gravityY: 100
        });
        
        emitter.explode(15, this.char.x, this.char.y - 100);

        this.tweens.add({
            targets: this.char,
            scaleX: this.char.scaleX * 1.05,
            scaleY: this.char.scaleY * 1.05,
            duration: 400,
            yoyo: true,
            repeat: 2
        });

        this.time.delayedCall(4000, () => {
            this.scene.start('TransitionScene', {
                targetScene: 'VolcanoScene',
                coverImageKey: 'kapak_yanardag',
                transitionText: 'Bölüm 2: Yanardağ'
            });
        });
    }
}