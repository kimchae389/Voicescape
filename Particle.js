class Particle {
    constructor(position,direction) {
        this.acceleration = createVector(0, 0);
        this.velocity = direction.copy();
        this.position = position.copy();
        this.lifespan = 255;
        this.size = random(2, 5);
    }
    
    applyForce(force) {
        this.acceleration.add(force);
    }

    run() {
        this.update();
        this.display();
    }

    update() {
        this.velocity.add(this.acceleration);
        this.position.add(this.velocity);

        this.acceleration.mult(0);
        this.lifespan -= 2;
    }

    display() {
        noStroke();
        fill(255, this.lifespan);
        circle(this.position.x, this.position.y, this.size);
    }

    isDead() {
        return this.lifespan < 0;
    }
}
