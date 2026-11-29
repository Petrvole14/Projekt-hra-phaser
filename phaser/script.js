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
let coins2;
let stanek1;
let stanek2;
let water;




function preload() {
    
    
    this.load.image('ground', 'obrazky/Grass.png');
    this.load.image('water', 'obrazky/Water.png');
    this.load.image('tree', 'obrazky/tree.png');
    
    this.load.spritesheet('player', 'obrazky/run.png', { frameWidth:48, frameHeight: 44 });
    this.load.spritesheet('coin', 'obrazky/coin.png', { frameWidth:16, frameHeight: 16 });
    this.load.image('tutorial', 'obrazky/tutorial.png');
    this.load.image("stanek", "obrazky/stanek.png");
    this.load.image("stanek2", "obrazky/stanek2.png");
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

    //stanek//

     stanek1 = this.add.image(1750, 500, 'stanek').setScale(1).setDepth(10);
     stanek2 = this.add.image(1300, 700, 'stanek2').setScale(2.5).setDepth(10).setVisible(false);



     stanek1.setInteractive({ useHandCursor: true });
     stanek1.on("pointerdown", () => {
        stanek1.setVisible(false);
        stanek2.setVisible(true);
    });

    stanek2.setInteractive();
    stanek2.on("pointerdown", (pointer, localX, localY) => {
        if (localX > 6 && localX < 49 && localY > 6 && localY < 70) {
            if (score >= 25) {
                score -= 25;
                scoretext.setText('Score: ' + score);
                
                const dropCoin2 = () => {
                    if (coins2.countActive(true) >= 5) {
                        return;
                    }
                    const coin2 = coins2.create(850, 100, 'coin').setScale(2).setDepth(10);
                    coin2.anims.play('spin', true);
                    coin2.body.setGravityY(300);
                    coin2.body.setCollideWorldBounds(true);
                    this.time.delayedCall(650, () => {
                        if (coin2.active) {
                            coin2.body.setVelocityY(0);
                            coin2.body.setAllowGravity(false);
                        }
                    });
                }
                this.time.addEvent({
                    delay: 1000,
                    callback: dropCoin2,
                    loop: true
                });
            }
        }
        else {
            stanek2.setVisible(false);
            stanek1.setVisible(true);
        }
    });
    stanek2.on("pointerdown", (pointer, localX, localY) => {
        if (localX > 53 && localX < 96 && localY > 6 && localY < 70) { 
            if (score >= 100) {
                score -= 100;
                scoretext.setText('Score: ' + score);

                const dropCoin3 = () => {
                    if (coins3.countActive(true) >= 5) {
                        return;
                    }
                    const coin3 = coins3.create(950, 100, 'coin').setScale(2).setDepth(10);
                    coin3.anims.play('spin', true);
                    coin3.body.setGravityY(300);
                    coin3.body.setCollideWorldBounds(true);
                    this.time.delayedCall(650, () => {
                        if (coin3.active) {
                            coin3.body.setVelocityY(0);
                            coin3.body.setAllowGravity(false);
                        }
                    });
                }
                this.time.addEvent({
                    delay: 1000,
                    callback: dropCoin3,
                    loop: true
                });
            }
         }
    });
    stanek2.on("pointerdown", (pointer, localX, localY) => {
        if (localX > 100 && localX < 143 && localY > 6 && localY < 70) {
            if (score >= 250) {
                score -= 250;
                scoretext.setText('Score: ' + score);

                const dropCoin4 = () => {
                    if (coins4.countActive(true) >= 5) {
                        return;
                    }
                    const coin4 = coins4.create(1050, 100, 'coin').setScale(2).setDepth(10);
                    coin4.anims.play('spin', true);
                    coin4.body.setGravityY(300);
                    coin4.body.setCollideWorldBounds(true);
                    this.time.delayedCall(650, () => {
                        if (coin4.active) {
                            coin4.body.setVelocityY(0);
                            coin4.body.setAllowGravity(false);
                        }
                    });
                }
                this.time.addEvent({
                    delay: 1000,
                    callback: dropCoin4,
                    loop: true
                });
            }
         }
    });




     
     

    

    

   
   
   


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
   coins2 = this.physics.add.group();
   coins3 = this.physics.add.group();
   coins4 = this.physics.add.group();
   coins5 = this.physics.add.group();

  
   const dropCoin = () => {
    if (coins.countActive(true) >= 5) {
      return;
    }

    const coin = coins.create(750, 100, 'coin').setScale(2).setDepth(10);
    coin.anims.play('spin', true);
    coin.body.setGravityY(300);
    coin.body.setCollideWorldBounds(true);


    this.time.delayedCall(700, () => {
        if (coin.active) {
            coin.body.setVelocityY(0);
            coin.body.setAllowGravity(false);
        }
    });
   }

   this.time.addEvent({
    delay: 1000,
    callback: dropCoin,
    loop: true
   });

   


   

   





    










   //collision//
   this.physics.add.overlap(player, coins, (player, coin,) => {
    score++;
    scoretext.setText('Score: ' + score);
    coin.disableBody(true, true);

    if (tutorial) {
        tutorial.destroy();
        tutorial = null;
    }
});
this.physics.add.overlap(player, coins2, (player, coin2,) => {
    score++;
    scoretext.setText('Score: ' + score);
    coin2.disableBody(true, true);

    if (tutorial) {
        tutorial.destroy();
        tutorial = null;
    }
});
this.physics.add.overlap(player, coins3, (player, coin3,) => {
    score++;
    scoretext.setText('Score: ' + score);
    coin3.disableBody(true, true);
    if (tutorial) {
        tutorial.destroy();
        tutorial = null;
    }
});
this.physics.add.overlap(player, coins4, (player, coin4,) => {
    score++;
    scoretext.setText('Score: ' + score);
    coin4.disableBody(true, true);
    if (tutorial) {
        tutorial.destroy();
        tutorial = null;
    }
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


