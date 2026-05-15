class FinalScene extends Phaser.Scene {
    constructor() {
        super('FinalScene');
    }

    preload() {
        this.load.image('finalBG', 'assets kopyası/final_bg_1778831602156.png');
        this.load.image('gokkusagi', 'assets kopyası/gokkusagi_1778831756754.png');
        this.load.image('mutluCocuk', 'assets kopyası/cocuk_mutlu_1778831651526.png');
    }

    create() {
        // 1. Arka Plan
        this.add.image(400, 300, 'finalBG').setDisplaySize(800, 600).setDepth(0);

        // 2. Gökkuşağı
        let gokkusagi = this.add.image(400, 200, 'gokkusagi').setScale(0.8).setAlpha(0).setDepth(10);

        // 3. Mutlu Karakter
        let char = this.add.image(400, 450, 'mutluCocuk').setScale(0.4).setDepth(20);

        // 4. Animasyonlar
        this.tweens.add({
            targets: gokkusagi,
            alpha: 1,
            y: 180,
            duration: 3000,
            ease: 'Power2'
        });

        this.tweens.add({
            targets: char,
            y: 410,
            duration: 400,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // 4.5. Canlı Konfeti Efekti
        let gfx = this.make.graphics({ x: 0, y: 0, add: false });
        gfx.fillStyle(0xffffff, 1);
        gfx.fillRect(0, 0, 10, 15);
        gfx.generateTexture('confetti', 10, 15);

        let particles = this.add.particles('confetti');
        let emitter = particles.createEmitter({
            x: { min: 0, max: 800 },
            y: -10,
            lifespan: 5000,
            speedY: { min: 150, max: 400 },
            speedX: { min: -100, max: 100 },
            rotate: { start: 0, end: 360 },
            scale: { start: 1, end: 0.5 },
            quantity: 4,
            blendMode: 'NORMAL'
        });
        particles.setDepth(30);

        // Renk değiştiren konfetiler
        this.time.addEvent({
            delay: 150,
            loop: true,
            callback: () => {
                let colors = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf1c40f, 0x9b59b6, 0xe67e22];
                let color = Phaser.Utils.Array.GetRandom(colors);
                emitter.setTint(color);
            }
        });

        // Balonlar
        this.generateBalloonTexture();
        for(let i=0; i<8; i++) {
            this.time.delayedCall(i * 500, () => this.createBalloon());
        }

        // 5. Tebrik Mesajı
        let msgBox = this.add.rectangle(400, 70, 700, 80, 0xffffff, 0.9).setDepth(40);
        msgBox.setStrokeStyle(4, 0xf1c40f);
        
        this.add.text(400, 70, 'TEBRİKLER! DUYGULARINI YÖNETMEYİ ÖĞRENDİN ✨', {
            fontSize: '26px',
            fill: '#2c3e50',
            fontStyle: 'bold'
        }).setOrigin(0.5).setDepth(41);

        // 6. Tekrar Oyna Butonu
        const restartBtn = this.add.text(400, 550, 'Tekrar Oyna ↺', {
            fontSize: '24px',
            fill: '#fff',
            backgroundColor: '#27ae60',
            padding: { x: 30, y: 15 },
            fontStyle: 'bold'
        })
        .setOrigin(0.5)
        .setDepth(40)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
            this.scene.start('TransitionScene', {
                targetScene: 'ParkScene',
                transitionText: 'Oyun Yeniden Başlıyor...'
            });
        });

        this.tweens.add({
            targets: restartBtn,
            scale: 1.05,
            duration: 800,
            yoyo: true,
            repeat: -1
        });
    }

    generateBalloonTexture() {
        let gfx = this.make.graphics({x:0, y:0, add:false});
        gfx.fillStyle(0xffffff, 1);
        gfx.fillEllipse(20, 25, 40, 50); // Gövde
        gfx.fillTriangle(20, 50, 15, 60, 25, 60); // Düğüm
        gfx.generateTexture('balloonObj', 40, 65);
    }

    createBalloon() {
        if (!this.scene.isActive('FinalScene')) return; // Sahne kapandıysa dur

        let colors = [0xe74c3c, 0x3498db, 0x2ecc71, 0xf1c40f, 0x9b59b6, 0xe67e22, 0x1abc9c];
        let c = Phaser.Utils.Array.GetRandom(colors);
        
        let x = Phaser.Math.Between(50, 750);
        let balloon = this.add.image(x, 650, 'balloonObj').setTint(c).setScale(Phaser.Math.FloatBetween(0.8, 1.2)).setDepth(15);
        
        this.tweens.add({
            targets: balloon,
            y: -100,
            x: balloon.x + Phaser.Math.Between(-100, 100),
            duration: Phaser.Math.Between(4000, 8000),
            ease: 'Sine.inOut',
            onComplete: () => {
                balloon.destroy();
                this.createBalloon(); 
            }
        });
    }
}