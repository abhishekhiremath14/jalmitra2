#include <WiFi.h>
#include <WebServer.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <OneWire.h>
#include <DallasTemperature.h>
#include <TinyGPSPlus.h>

const char* ssid = "rc";
const char* password = "1234567890";

#define PH_PIN  34  //pins in confirad access
#define TDS_PIN 35   
#define TURB_PIN 32  
#define ONE_WIRE_BUS 4  
#define GPS_RX 16   
#define GPS_TX 17   
#define GREEN_LED 25   
#define RED_LED 26  
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
       Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);
OneWire oneWire(ONE_WIRE_BUS);
DallasTemperature tempSensor(&oneWire);
TinyGPSPlus gps;
WebServer server(80);
float phValue  = 7.0;

float tdsValue = 0.0; 

float turbidityValue = 0.0;

float tempValue = 25.0;  

double gpsLat = 0.0;

double gpsLng = 0.0;

bool gpsValid = false;

bool isWaterSafe = true;

unsigned long lastReadTime = 0;
const unsigned long readInterval = 1000;

float phOffset = 0.0;

float readAverageVoltage(int pin, int samples = 20) {
  long sum = 0;
  for (int i = 0; i < samples; i++) {
    sum += analogRead(pin);
 delayMicroseconds(200);
  }
  return (sum / (float)samples) * (3.3 / 4095.0);
}

void readSensors() //reading sensors  
{ 
  tempSensor.requestTemperatures();
  float t = tempSensor.getTempCByIndex(0);
  if (t != DEVICE_DISCONNECTED_C && t > -10.0 && t < 100.0) {
 tempValue = t;
  }

  float phVolt = readAverageVoltage(PH_PIN);//floating sensor
  phValue = 7.0 + ((2.5 - phVolt) / 0.18) + phOffset;
  phValue = constrain(phValue, 0.0, 14.0);

  
  float tdsVolt = readAverageVoltage(TDS_PIN);
  float compensationCoeff = 1.0 + 0.02 * (tempValue - 25.0);
  float compensatedVolt = tdsVolt / compensationCoeff;
  tdsValue = (133.42 * pow(compensatedVolt, 3)
 - 255.86 * pow(compensatedVolt, 2)
   + 857.39 * compensatedVolt) * 0.5;
  if (tdsValue < 0) tdsValue = 0;

  float turbVolt = readAverageVoltage(TURB_PIN);
  if (turbVolt >= 2.5) {
   turbidityValue = 0.0;
  } else {
 turbidityValue = (2.5 - turbVolt) * 1200.0;
 if (turbidityValue < 0) turbidityValue = 0;
  }

  
  
  
  
  
  bool phSafe   = (phValue >= 6.5 && phValue <= 8.5);
  bool tdsSafe  = (tdsValue <= 500.0);
  bool turbSafe = (turbidityValue <= 5.0);
  isWaterSafe = phSafe && tdsSafe && turbSafe;

  digitalWrite(GREEN_LED, isWaterSafe ? HIGH : LOW);
  digitalWrite(RED_LED,   isWaterSafe ? LOW  : HIGH);
}





void updateOLED() {
  display.clearDisplay();

  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);

  display.setCursor(0, 0);
  display.printf("Status: %s", isWaterSafe ? "SAFE" : "WARNING!");
  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);

display.setCursor(0, 14);
  display.printf("pH  : %.2f", phValue);

  display.setCursor(0, 26);

display.printf("TDS : %.0f ppm", tdsValue);

  display.setCursor(0, 38);

  display.printf("Turb: %.1f NTU", turbidityValue);

  display.setCursor(0, 50);

  display.printf("Temp: %.1f C", tempValue);
  display.display();


}

void handleApiData()
 {
  server.sendHeader("Access-Control-Allow-Origin", "*");

  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");

  String json = "{";

  json += "\"ph\":" + String(phValue, 2) + ",";

  json += "\"tds\":" + String(tdsValue, 1) + ",";

  json += "\"turbidity\":" + String(turbidityValue, 1) + ",";

  json += "\"temperature\":" + String(tempValue, 1) + ",";

  json += "\"lat\":" + String(gpsLat, 6) + ",";

  json += "\"lng\":" + String(gpsLng, 6) + ",";
  json += "\"gpsValid\":" + String(gpsValid ? "true" : "false") + ",";
  json += "\"status\":\"" + String(isWaterSafe ? "safe" : "warning") + "\",";
  json += "\"safe\":" + String(isWaterSafe ? "true" : "false");
  json += "}";

  
  
  
  
  server.send(200, "application/json", json);
}




void handleOptions() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  server.send(204);
}




void setup() {



  Serial.begin(115200);


  pinMode(GREEN_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);
  digitalWrite(GREEN_LED, LOW);
  digitalWrite(RED_LED, LOW);


  tempSensor.begin();
  Serial2.begin(9600, SERIAL_8N1, GPS_RX, GPS_TX);


  if (display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    display.clearDisplay();
    display.setTextSize(1);
    display.setTextColor(SSD1306_WHITE);
    display.setCursor(0, 20);
    display.println("Connecting WiFi...");
    display.display();

  }

  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");

  }
  Serial.println("\nConnected! ESP32 API: http://" + WiFi.localIP().toString() + "/api/data");
 display.clearDisplay();
  display.setCursor(0, 15);
  display.println("Web API Ready:");
  display.setCursor(0, 30);
  display.println(WiFi.localIP());
  display.display();
  delay(2000);
  server.on("/api/data", HTTP_GET, handleApiData);
  server.on("/api/data", HTTP_OPTIONS, handleOptions);
  server.begin();
}
void loop() 

{
  server.handleClient();
  while (Serial2.available() > 0) {
    gps.encode(Serial2.read());
    if (gps.location.isValid()) {
      gpsLat = gps.location.lat();
      gpsLng = gps.location.lng();
      gpsValid = true;

    }


  }

  if (millis() - lastReadTime >= readInterval) {
    lastReadTime = millis();
    readSensors();
    updateOLED();



    Serial.printf("pH: %.2f | TDS: %.0f ppm | Turb: %.1f NTU | Temp: %.1f C | %s\n",
     phValue, tdsValue, turbidityValue, tempValue,
     isWaterSafe ? "SAFE" : "WARNING");
  }

  
}