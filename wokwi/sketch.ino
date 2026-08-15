#include <DHT.h>

#define DHT_PIN 4
#define DHT_TYPE DHT22

#define AIR_QUALITY_PIN 34
#define LIGHT_SENSOR_PIN 35

DHT dht(DHT_PIN, DHT_TYPE);

void setup() {

  Serial.begin(115200);

  dht.begin();

  Serial.println("IoT Environmental Monitor");
  Serial.println("ESP32 starting...");
  Serial.println();
}

void loop() {

  float temperature = dht.readTemperature();
  float humidity = dht.readHumidity();

  int airQuality = analogRead(AIR_QUALITY_PIN);
  int lightLevel = analogRead(LIGHT_SENSOR_PIN);

  airQuality = map(
    airQuality, 0, 4095, 0, 500
  );

  lightLevel = map(
    lightLevel, 0, 4095, 0, 100
  );

  Serial.println("-------------------------");

  Serial.print("Temperature: ");
  Serial.print(temperature);
  Serial.println(" °C");

  Serial.print("Humidity: ");
  Serial.print(humidity);
  Serial.println(" %");

  Serial.print("Air Quality: ");
  Serial.println(airQuality);

  Serial.print("Light Level: ");
  Serial.print(lightLevel);
  Serial.println(" %");

  Serial.println("-------------------------");

  delay(3000);
}