const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#95a5a6',
    scene: [ParkScene, TransitionScene, VolcanoScene, ForestScene, FinalScene]
};

const game = new Phaser.Game(config);