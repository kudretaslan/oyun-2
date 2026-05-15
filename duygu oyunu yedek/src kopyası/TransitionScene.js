class TransitionScene extends Phaser.Scene {
    constructor() {
        super('TransitionScene');
    }

    init(data) {
        this.targetScene = data?.targetScene || 'ParkScene';
        this.coverImageKey = data?.coverImageKey || null;
        this.transitionText = data?.transitionText || 'Oyun Başlıyor';
    }

    preload() {
        this.load.image('kapak_giris', 'assets kopyası/kapak_giris_1778831832085.png');
        this.load.image('kapak_yanardag', 'assets kopyası/kapak_yanardag_1778831847284.png');
        this.load.image('kapak_orman', 'assets kopyası/orman_karanlik_bg_1778831571900.png');
        this.load.image('kapak_final', 'assets kopyası/final_bg_1778831602156.png');
    }

    create() {
        if (this.coverImageKey && this.textures.exists(this.coverImageKey)) {
            this.add.image(400, 300, this.coverImageKey).setDisplaySize(800, 600);
        } else {
            this.add.rectangle(400, 300, 800, 600, 0x87ceeb);
        }

        this.add.rectangle(400, 500, 500, 70, 0x000000, 0.5);

        this.add.text(400, 500, this.transitionText, {
            fontSize: '30px',
            fill: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.time.delayedCall(2500, () => {
            this.scene.start(this.targetScene);
        });
    }
}