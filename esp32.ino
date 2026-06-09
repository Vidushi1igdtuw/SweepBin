#include <ESP32Servo.h>

/* ---------- INNER SYSTEM (UNCHANGED) ---------- */
#define MOISTURE_PIN 34

#define TRIG_PIN 19
#define ECHO_PIN 21

#define SERVO_PIN 25

#define SERVO_STRAIGHT 78
#define SERVO_WET      48
#define SERVO_DRY      108

#define WET_LEVEL        3800
#define ULTRA_DISTANCE   15

Servo flap;
bool actionDone = false;

/* ---------- OUTER BUZZER (REPLACES OUTER SERVO) ---------- */
#define OUTER_TRIG 5
#define OUTER_ECHO 18
#define BUZZER_PIN 14     // buzzer connected here

#define OUTER_DISTANCE 15

/* ---------- ULTRASONIC FUNCTIONS ---------- */
long getDistanceInner() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH, 25000);
  if (duration == 0) return 999;
  return duration * 0.034 / 2;
}

long getDistanceOuter() {
  digitalWrite(OUTER_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(OUTER_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(OUTER_TRIG, LOW);

  long duration = pulseIn(OUTER_ECHO, HIGH, 25000);
  if (duration == 0) return 999;
  return duration * 0.034 / 2;
}

void setup() {
  Serial.begin(9600);

  // Inner ultrasonic
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  // Outer ultrasonic
  pinMode(OUTER_TRIG, OUTPUT);
  pinMode(OUTER_ECHO, INPUT);

  // Buzzer
  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  analogSetPinAttenuation(MOISTURE_PIN, ADC_11db);

  // Inner servo
  flap.setPeriodHertz(50);
  flap.attach(SERVO_PIN, 500, 2400);
  flap.write(SERVO_STRAIGHT);

  delay(2000);
}

void loop() {

  /* ---------- OUTER BUZZER CONTROL ---------- */
  long outerDistance = getDistanceOuter();
  Serial.print("Outer Distance: ");
  Serial.println(outerDistance);

  if (outerDistance < OUTER_DISTANCE) {
    digitalWrite(BUZZER_PIN, HIGH);  // turn buzzer ON
    delay(1200);                      // buzz duration
    digitalWrite(BUZZER_PIN, LOW);    // turn buzzer OFF
    delay(1500);                      // cooldown
  }

  /* ---------- INNER SYSTEM (EXACT SAME LOGIC) ---------- */
  int moisture = analogRead(MOISTURE_PIN);
  long distance = getDistanceInner();

  Serial.print("Moisture: ");
  Serial.print(moisture);
  Serial.print(" | Inner Distance: ");
  Serial.println(distance);

  if (distance > ULTRA_DISTANCE && moisture >= WET_LEVEL) {
    actionDone = false;
    flap.write(SERVO_STRAIGHT);
    delay(300);
    return;
  }

  if (!actionDone) {

    if (moisture < WET_LEVEL) {
      Serial.println("WET WASTE");
      flap.write(SERVO_WET);
    }
    else if (distance < ULTRA_DISTANCE) {
      Serial.println("DRY WASTE");
      flap.write(SERVO_DRY);
    }

    delay(2000);
    flap.write(SERVO_STRAIGHT);
    delay(1500);

    actionDone = true;
  }

  delay(400);
}
