class ForestScene extends Phaser.Scene {
    constructor() {
        super('ForestScene');
    }

    preload() {
        // Görselleri yüklüyoruz
        this.load.image('ormanAydinlik', 'assets kopyası/orman_aydinlik_bg_1778831558948.png');
        this.load.image('ormanKaranlik', 'assets kopyası/orman_karanlik_bg_1778831571900.png');
        this.load.image('korkanCocuk', 'assets kopyası/cocuk_korkan_1778831662844.png');
        this.load.image('maske', 'assets kopyası/spot_isigi.jpg.avif'); // maske ayni kaldi
        this.load.image('mutluCocuk', 'assets kopyası/cocuk_mutlu_1778831651526.png'); 
    }

    create() {
        // 1. Aydınlık (alt) katmanı ekle
        this.aydinlikBG = this.add.image(400, 300, 'ormanAydinlik').setDisplaySize(800, 600);

        // 2. Karanlık (üst) katmanı ekle
        this.karanlikBG = this.add.image(400, 300, 'ormanKaranlik').setDisplaySize(800, 600);

        // 3. Fener Maskesi Oluşturma
        this.isikMaskesi = this.make.sprite({
            x: 400,
            y: 300,
            key: 'maske',
            add: false
        }).setScale(0.5); // Fener ışığını küçülttük

        // Maskeyi uygula
        this.karanlikBG.mask = new Phaser.Display.Masks.BitmapMask(this, this.isikMaskesi);
        this.karanlikBG.mask.invertAlpha = true; 

        // Maske Titreşimi (Fener Efekti)
        this.isikTween = this.tweens.add({
            targets: this.isikMaskesi,
            scale: 0.52,
            duration: 150,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // 3.5 Ateş Böcekleri (Karanlık ormanda ışıldayanlar)
        this.generateFireflyTexture();
        let particles = this.add.particles('firefly');
        this.fireflyEmitter = particles.createEmitter({
            x: { min: 0, max: 800 },
            y: { min: 0, max: 600 },
            lifespan: 3000,
            speedX: { min: -30, max: 30 },
            speedY: { min: -30, max: 30 },
            scale: { start: 0, end: 1.5, yoyo: true },
            alpha: { start: 0, end: 0.8, yoyo: true },
            quantity: 2,
            blendMode: 'ADD'
        });
        particles.setDepth(5); // Karanlık katmanın üstünde

        // 4. Karakter
        this.char = this.add.image(150, 480, 'korkanCocuk').setScale(0.3);
        
        this.titreme = this.tweens.add({
            targets: this.char,
            x: '+=3',
            duration: 50,
            yoyo: true,
            repeat: -1
        });

        // 5. Diyalog
        this.dialogBox = this.add.rectangle(400, 100, 750, 80, 0x000000, 0.7).setDepth(10);
        this.dialogText = this.add.text(400, 100, 'Burası çok karanlık... Fenerinle gölgeleri kontrol eder misin?', { 
            fontSize: '20px', fill: '#fff' 
        }).setOrigin(0.5).setDepth(11);

        // 6. Fare Takibi
        this.input.on('pointermove', this.moveFlashlight, this);

        // 7. Görevi Bitirme Butonu
        this.time.delayedCall(5000, () => {
            this.showFinishButton();
        });
    }

    generateFireflyTexture() {
        let gfx = this.make.graphics({x:0, y:0, add:false});
        gfx.fillStyle(0xf1c40f, 1);
        gfx.fillCircle(4, 4, 4);
        gfx.fillStyle(0xffffff, 1);
        gfx.fillCircle(4, 4, 2);
        gfx.generateTexture('firefly', 8, 8);
    }

    // Fener hareket fonksiyonu
    moveFlashlight(pointer) {
        if (this.isikMaskesi) {
            this.isikMaskesi.x = pointer.x;
            this.isikMaskesi.y = pointer.y;
        }
    }

    showFinishButton() {
        this.btnOk = this.add.text(400, 300, 'Korkulacak bir şey yokmuş! ✨', {
            backgroundColor: '#f1c40f', padding: { x: 20, y: 10 }, fontSize: '24px', color: '#000'
        })
        .setOrigin(0.5)
        .setDepth(20)
        .setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.finishForest());

        this.tweens.add({
            targets: this.btnOk,
            scale: 1.1,
            duration: 800,
            yoyo: true,
            repeat: -1
        });
    }

    finishForest() {
        // 1. Fare takip olayını durdur
        this.input.off('pointermove', this.moveFlashlight, this);

        // 2. Karanlık katmanı ve maskeyi yok et
        if (this.karanlikBG) this.karanlikBG.destroy();
        if (this.isikMaskesi) this.isikMaskesi.destroy();
        if (this.isikTween) this.isikTween.stop();
        
        // 3. Butonu ekrandan kaldır
        if (this.btnOk) this.btnOk.destroy();

        // Ateş böceklerini daha coşkulu hale getir (ormanın aydınlık halinde de güzel durur)
        this.fireflyEmitter.setSpeedX({min: -100, max: 100});
        this.fireflyEmitter.setSpeedY({min: -100, max: 100});
        this.fireflyEmitter.setQuantity(5);

        // 4. Karakteri güncelle
        this.char.setTexture('mutluCocuk');
        if (this.titreme) this.titreme.stop(); // Titremeyi durdur
        this.char.setX(150); // Titremeden kalan kayıklığı düzelt
        
        this.tweens.add({
            targets: this.char,
            y: '-=20',
            duration: 300,
            yoyo: true,
            repeat: 2
        });

        // 5. Metni güncelle
        this.dialogText.setText('Harika! Işık tutunca her şeyin ne kadar sevimli olduğunu gördük.');
        
        this.time.delayedCall(4000, () => {
            this.scene.start('FinalScene'); 
        });
    }
}