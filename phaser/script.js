const config = {
    type: Phaser.AUTO,
    width: 1920,
    height: 1080,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: true,
        },
    },
    scene: {
        preload: preload,
        create: create,
        update: update,
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH


        
    }
    
};


let background;
let player;
let cursors;
let coins;
let scoretext;
let score = 0;
let tutorial;




function preload() {
    
    
    this.load.image('ground', 'obrazky/Grass.png');
    this.load.image('water', 'obrazky/Water.png');
    this.load.image('tree', 'obrazky/tree.png');
    
    this.load.spritesheet('player', 'obrazky/run.png', { frameWidth:48, frameHeight: 44 });
    this.load.spritesheet('coin', 'obrazky/coin.png', { frameWidth:16, frameHeight: 16 });
    this.load.image('tutorial', 'obrazky/tutorial.png');
}



function create() {

    

    this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('player', { start: 8, end: 15 }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('player', { start: 16, end: 23 }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'down',
        frames: this.anims.generateFrameNumbers('player', { start: 24, end: 31 }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'up',
        frames: this.anims.generateFrameNumbers('player', { start: 1, end: 7 }),
        frameRate: 10,
        repeat: -1
    });
    this.anims.create({
        key: 'spin',
        frames: this.anims.generateFrameNumbers('coin', { start: 0, end: 11 }),
        frameRate: 10,
        repeat: -1
    });






    //mapa//



   const platform = this.physics.add.staticGroup();
   platform.create(960, 250, 'ground').setScale(1.5).refreshBody();
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 250 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 323 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 396 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 469 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 542 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 615 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 688 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 761 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 834 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 907 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 980 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 1053 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 177 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 104 , 'ground').setScale(2).refreshBody();
   }
   for (let i = 0; i < 31; i++) {
    platform.create(80 * i, 31 , 'ground').setScale(2).refreshBody();
   }

   water = this.add.image(200, 540, 'water').setScale(5).setDepth(5);

   const trees = this.physics.add.staticGroup();
   for (let i = 0; i < 5; i++) {
    trees.create(100 * i + 750, 100 ,  'tree').setScale(2).refreshBody();
   }

    
   
   
   


   //controls¨
   this.cursors = this.input.keyboard.createCursorKeys();

 


   //player//
   player = this.physics.add.sprite(100, 100, 'player').setScale(2).setDepth(10);
   player.body.setCollideWorldBounds(true);

   




   // tutorial

   tutorial = this.add.image(1700, 100, 'tutorial').setScale(0.4).setDepth(20);
   tutorial.setInteractive();


   //coin

   coins = this.physics.add.group();

    const coin = coins.create(750, 100, 'coin').setScale(1.5);
    coin.anims.play('spin', true);

    const dropCoin = () => {
    coin.enableBody(true, 750, 100, true, true);   // původní pozice
    coin.body.setAllowGravity(true);
    coin.body.setGravityY(100);
    coin.body.setVelocity(0, 0);
    coin.anims.play('spin', true);

    this.time.delayedCall(1000, () => {
        coin.body.setVelocity(0, 0);
        coin.body.setAllowGravity(false);
    });
};

dropCoin();





   //collision//
   this.physics.add.overlap(player, coin, () => {
    score++;
    scoretext.setText('Score: ' + score);

    if (tutorial) {
        tutorial.destroy();
        tutorial = null;
    }

    coin.disableBody(true, true);

    this.time.delayedCall(1000, dropCoin);
});
    

 

    //text//




    
   
   
   
   
   scoretext = this.add.text(16, 16, 'Score: 0', { fontSize: '32px', fill: '#000' });
    
}




function update() {
    const speed = 1.5;
    if (this.cursors.left.isDown) {
        player.x -= speed;
        player.anims.play("right", true);
        
    }
    else if (this.cursors.right.isDown) {

        player.x += speed;
        player.anims.play("left", true);
        
        
    }
    else if (this.cursors.up.isDown) {
        player.y -= speed;
        player.anims.play("up", true);
        
    } else if (this.cursors.down.isDown) {
        player.y += speed;
        player.anims.play("down", true);
    }
    else {
        player.anims.stop();
    }
}


const game = new Phaser.Game(config);


