function createAsteroids () {
    asteroidList = [assets.image`asteroid2`, assets.image`asteroid0`]
    info.startCountdown(15)
    while (info.countdown() > 0) {
        projectile = sprites.createProjectileFromSide(asteroidList._pickRandom(), randint(-75, -25), randint(-25, 25))
        projectile.setPosition(160, randint(5, 115))
        pause(randint(250, 1000))
    }
}
function startGame () {
    info.setLife(3)
    scene.setBackgroundImage(assets.image`spaceBackground`)
    scroller.scrollBackgroundWithSpeed(-50, 0)
    discovery = sprites.create(assets.image`discoveryShuttle`, SpriteKind.Player)
    discovery.z = 10
    discovery.setPosition(30, 60)
    controller.moveSprite(discovery, 75, 75)
    discovery.setStayInScreen(true)
    createAsteroids()
}
info.onCountdownEnd(function () {
    hubble = sprites.create(assets.image`hubbleTelescope`, SpriteKind.Player)
    hubble.setPosition(140, 55)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.InBackground)
    scroller.scrollBackgroundWithSpeed(0, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.magicWand), music.PlaybackMode.InBackground)
    sprites.destroyAllSpritesOfKind(SpriteKind.Player)
    sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
    scene.setBackgroundImage(assets.image`kellyScreen`)
    game.showLongText("Congratulations Astronaut!", DialogLayout.Bottom)
    game.showLongText("Our mission was a success!", DialogLayout.Bottom)
    game.reset()
})
let hubble: Sprite = null
let discovery: Sprite = null
let projectile: Sprite = null
let asteroidList: Image[] = []
scene.setBackgroundImage(assets.image`splashScreen`)
game.showLongText("Discovery Astronauts", DialogLayout.Bottom)
scene.setBackgroundImage(assets.image`kellyScreen`)
game.showLongText("Hello, My name is Astronaut Scott Kelly", DialogLayout.Bottom)
game.showLongText("I need your help as a co-pilot to navigate the space shuttle", DialogLayout.Bottom)
game.showLongText("Use the UP and DOWN arrow keys to navigate the shuttle", DialogLayout.Bottom)
game.showLongText("But remember, watch out for asteroids!!", DialogLayout.Bottom)
startGame()
