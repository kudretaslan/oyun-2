class VolcanoScene extends Phaser.Scene {
    constructor() {
        super('VolcanoScene');
    }

    preload() {
        this.load.image('volkanBG', 'assets kopyası/volkan_bg_1778831586882.png');
        this.load.image('kizginKarakter', 'assets kopyası/cocuk_sinirli_1778831682749.png');
        this.load.image('sakinKarakter', 'assets kopyası/cocuk_sakin_1778831695587.png');
    }

    create() {
        // ARKA PLAN
        this.bg = this.add.image(400, 300, 'volkanBG');
        this.bg.setDisplaySize(800, 600);

        // DUMAN EFEKTİ
        this.generateSmokeTexture();
        let particles = this.add.particles('smokeParticle');
        this.smokeEmitter = particles.createEmitter({
            x: 400,
            y: 200,
            speed: { min: 20, max: 100 },
            angle: { min: 250, max: 290 },
            scale: { start: 1, end: 4 },
            alpha: { start: 0.6, end: 0 },
            lifespan: 3000,
            blendMode: 'NORMAL'
        });

        // KARAKTER
        this.char = this.add.image(400, 450, 'kizginKarakter')
            .setScale(0.2)
            .setTint(0xffaaaa);

        // DİYALOG
        this.dialogBox = this.add.rectangle(400, 120, 750, 100, 0x000000, 0.7);

        this.dialogText = this.add.text(
            400,
            120,
            'Eyvah! Volkan patlamak üzere çünkü karakterimiz çok öfkeli!\nOna sakinleşmesi için yardım edelim mi?',
            {
                fontSize: '20px',
                fill: '#fff',
                align: 'center',
                wordWrap: { width: 700 }
            }
        ).setOrigin(0.5);

        this.breathStep = 0;

        // NEFES BUTONU
        this.btnBreath = this.add.text(400, 310, 'Derin Nefes Al 🌬️ (1/3)', {
            backgroundColor: '#c0392b',
            padding: { x: 20, y: 12 },
            fontSize: '24px',
            fontStyle: 'bold'
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.breatheAction());

        // Make button pulse
        this.btnTween = this.tweens.add({
            targets: this.btnBreath,
            scale: 1.05,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    generateSmokeTexture() {
        let gfx = this.make.graphics({x:0, y:0, add:false});
        gfx.fillStyle(0x7f8c8d, 0.8);
        gfx.fillCircle(10, 10, 10);
        gfx.generateTexture('smokeParticle', 20, 20);
    }

    breatheAction() {
        this.breathStep++;

        // Disable button briefly to prevent spam
        this.btnBreath.disableInteractive();

        // Karakterin nefes alma animasyonu (büyüyüp küçülme)
        this.tweens.add({
            targets: this.char,
            scale: 0.25,
            duration: 800,
            yoyo: true,
            ease: 'Sine.easeInOut',
            onComplete: () => {
                this.updateStep();
            }
        });
    }

    updateStep() {
        if (this.breathStep === 1) {
            this.btnBreath.setText('Bir Daha... 🌬️ (2/3)');
            this.btnBreath.setStyle({ backgroundColor: '#d35400' });
            this.smokeEmitter.setFrequency(200); // Daha az duman
            this.char.setTint(0xffcccc);
            this.dialogText.setText('İçine çek... Ve yavaşça bırak...');
            this.btnBreath.setInteractive({ useHandCursor: true });

        } else if (this.breathStep === 2) {
            this.btnBreath.setText('Son Kez! 🌬️ (3/3)');
            this.btnBreath.setStyle({ backgroundColor: '#e67e22' });
            this.smokeEmitter.setFrequency(500); // Çok az duman
            this.char.setTint(0xffdddd);
            this.dialogText.setText('Çok iyi gidiyorsun, biraz daha rahatladık...');
            this.btnBreath.setInteractive({ useHandCursor: true });

        } else if (this.breathStep === 3) {
            this.finishVolcano();
        }
    }

    finishVolcano() {
        this.btnBreath.destroy();
        if(this.btnTween) this.btnTween.stop();

        this.smokeEmitter.stop(); // Dumanı tamamen durdur

        this.char.setTexture('sakinKarakter');
        this.char.clearTint();

        // Arka planı hafifçe mavi/yeşil tonuna boyayarak sakinleşmeyi vurgula
        this.tweens.add({
            targets: this.bg,
            tint: 0x88ccff, // soothing blueish tint
            duration: 2000
        });

        this.dialogText.setText(
            'Harika! Derin nefes almak bizi sakinleştirdi.\nVolkan artık tehlikeli değil.\nSıradaki Durak: Karanlık Orman...'
        );

        this.time.delayedCall(4000, () => {
            this.scene.start('ForestScene');
        });
    }
}