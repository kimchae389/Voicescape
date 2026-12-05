let systems = [];

let facePosition;
let mouthPosition;
let mouthOpen = 0;

function setup() {
  createCanvas(720, 400);
  facePosition = createVector(155, height / 2);
  mouthPosition = createVector(
        facePosition.x + 60,
        facePosition.y + 8
  );
  
  systems.push(new ParticleSystem(mouthPosition));
}

function draw() {
  background(0);
  updateMouth();
  drawFace();
   if (mouthOpen > 0.08) {
        let amount = floor(map(mouthOpen, 0, 1, 1, 8));

        for (let i = 0; i < amount; i++) {
            let angle = random(-PI / 4, PI / 4);
            let speed = random(2, 4);

            let direction = p5.Vector
                .fromAngle(angle)
                .mult(speed);

            systems[0].addParticle(direction);
        }
    }

  
    let wind = createVector(
        0,
        sin(frameCount * 0.035) * 0.025
    );

    for (let system of systems) {
        system.applyForce(wind);
        system.run();
    }

    drawGuide();
}

function updateMouth() {
    let overFace =
        mouseX > facePosition.x - 75 &&
        mouseX < facePosition.x + 80 &&
        mouseY > facePosition.y - 125 &&
        mouseY < facePosition.y + 110;

    let target = (mouseIsPressed && overFace) ? 1 : 0;

    mouthOpen = lerp(mouthOpen, target, 0.22);

    mouthPosition.set(
        facePosition.x + 60,
        facePosition.y + 8
    );

    systems[0].origin.set(mouthPosition);
}

function drawFace() {
    push();

    translate(facePosition.x, facePosition.y);

    noStroke();
    fill(255);

    beginShape();

    vertex(-65, -110);
    vertex(-25, -125);
    vertex(20, -110);
    vertex(45, -75);
    vertex(50, -40);
    vertex(65, -20);
    vertex(80, -10);
    vertex(65, 0);
    vertex(75, 10);
    vertex(60, 20);
    vertex(50, 45);
    vertex(35, 75);
    vertex(0, 95);
    vertex(-55, 85);
    vertex(-75, 30);
    vertex(-75, -60);

    endShape(CLOSE);

    fill(0);
    ellipse(
        65,
        10,
        5 + mouthOpen * 17,
        3 + mouthOpen * 13
    );

    pop();
}

function drawGuide() {
    noStroke();
    fill(180);
    textAlign(CENTER);
    textSize(13);

    text(
        "얼굴을 클릭하거나 드래그해 보세요",
        width / 2,
        height - 18
    );
}