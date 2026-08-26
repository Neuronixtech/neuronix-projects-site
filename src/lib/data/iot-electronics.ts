import type { Project } from "@/lib/types";

export const iotElectronicsProjects: Project[] = [
  {
    slug: "smart-home-automation-iot",
    title: "Smart Home Automation using IoT",
    category: "iot-electronics",
    tagline: "App-controlled home automation system built on ESP32/NodeMCU",
    description:
      "An IoT-based home automation system that lets users control lights, fans and appliances remotely via a mobile app, built on ESP32/NodeMCU with relay switching.",
    techStack: ["ESP32/NodeMCU", "Arduino IDE", "Relay Module", "Blynk/Firebase"],
    difficulty: "Beginner",
    features: [
      "Remote appliance control via mobile app",
      "Relay-based switching circuit",
      "Real-time device status sync",
      "Voice control integration (optional add-on)",
      "Circuit diagram and full report included",
    ],
  },
  {
    slug: "iot-based-weather-monitoring",
    title: "IoT-Based Weather Monitoring System",
    category: "iot-electronics",
    tagline: "Real-time temperature, humidity and pressure monitoring with cloud logging",
    description:
      "A weather monitoring station that collects temperature, humidity and pressure data using sensors and uploads readings to the cloud for real-time viewing and logging.",
    techStack: ["NodeMCU/ESP8266", "DHT11/BMP180 Sensors", "ThingSpeak/Firebase"],
    difficulty: "Beginner",
    features: [
      "Real-time sensor data collection",
      "Cloud dashboard for live monitoring",
      "Historical data logging and graphs",
      "Low-cost sensor wiring guide",
      "Report and circuit diagram included",
    ],
  },
  {
    slug: "smart-agriculture-monitoring",
    title: "Smart Agriculture Monitoring & Irrigation System",
    category: "iot-electronics",
    tagline: "Soil-moisture-based automated irrigation with remote monitoring",
    description:
      "An IoT system for farms that monitors soil moisture, temperature and humidity, automatically triggering irrigation pumps when needed, with remote monitoring via a dashboard.",
    techStack: ["Arduino/ESP32", "Soil Moisture Sensor", "Relay + Water Pump", "Blynk"],
    difficulty: "Intermediate",
    features: [
      "Automated irrigation based on soil moisture threshold",
      "Remote monitoring dashboard",
      "Manual override control from app",
      "Sensor calibration guide",
      "Complete report and wiring diagram",
    ],
  },
  {
    slug: "vehicle-tracking-gps-gsm",
    title: "GPS/GSM Based Vehicle Tracking System",
    category: "iot-electronics",
    tagline: "Real-time vehicle location tracking using GPS and GSM modules",
    description:
      "A vehicle tracking system that uses GPS to obtain location data and GSM to transmit it, allowing real-time tracking of a vehicle's position via SMS or a web map.",
    techStack: ["Arduino/ESP32", "GPS Module (NEO-6M)", "GSM Module (SIM800L)"],
    difficulty: "Intermediate",
    features: [
      "Real-time GPS coordinate acquisition",
      "SMS/web-based location reporting",
      "Geofencing alert (optional add-on)",
      "Power-efficient circuit design",
      "Circuit diagram and full report",
    ],
  },
  {
    slug: "smart-dustbin-waste-management",
    title: "Smart Dustbin for Waste Level Monitoring",
    category: "iot-electronics",
    tagline: "Ultrasonic sensor-based bin-fill monitoring with alert notifications",
    description:
      "An IoT-enabled smart dustbin that uses an ultrasonic sensor to monitor fill level and sends alerts when the bin needs to be emptied, aimed at smart city waste management.",
    techStack: ["Arduino/NodeMCU", "Ultrasonic Sensor (HC-SR04)", "IoT Cloud Dashboard"],
    difficulty: "Beginner",
    features: [
      "Real-time fill-level detection",
      "Threshold-based alert notifications",
      "Cloud dashboard for multiple bins",
      "Compact, low-power circuit design",
      "Report and circuit diagram included",
    ],
  },
  {
    slug: "health-monitoring-wearable",
    title: "IoT-Based Patient Health Monitoring System",
    category: "iot-electronics",
    tagline: "Wearable-style sensor kit for real-time heart rate and temperature monitoring",
    description:
      "A patient monitoring system that continuously tracks heart rate, body temperature and SpO2 using sensors and streams the data to a caregiver dashboard in real time.",
    techStack: ["Arduino/ESP32", "Pulse Sensor", "MAX30100", "Firebase/ThingSpeak"],
    difficulty: "Intermediate",
    features: [
      "Real-time vitals monitoring (HR, temp, SpO2)",
      "Threshold-based emergency alerts",
      "Cloud dashboard for remote viewing",
      "Compact wearable-style circuit layout",
      "Full report and demo instructions",
    ],
  },
  {
    slug: "home-security-motion-detection",
    title: "IoT Home Security System with Motion Detection",
    category: "iot-electronics",
    tagline: "PIR-sensor based intrusion detection with camera capture and alerts",
    description:
      "A home security system that detects motion using a PIR sensor, captures an image via camera module, and sends an instant alert notification to the homeowner's phone.",
    techStack: ["ESP32-CAM", "PIR Sensor", "Blynk/Telegram Bot API"],
    difficulty: "Intermediate",
    features: [
      "Motion-triggered image capture",
      "Instant mobile alert notifications",
      "Live camera feed access",
      "Low false-positive tuning guide",
      "Circuit diagram and report included",
    ],
  },
  {
    slug: "gesture-controlled-robot",
    title: "Gesture-Controlled Robot using Accelerometer",
    category: "iot-electronics",
    tagline: "Hand-gesture based robot control using MPU6050 and RF communication",
    description:
      "A robot car controlled by hand gestures, using an accelerometer/gyroscope module on the transmitter side and RF communication to drive motors on the receiver robot.",
    techStack: ["Arduino Uno/Nano", "MPU6050", "RF Module (nRF24L01)", "Motor Driver (L298N)"],
    difficulty: "Intermediate",
    features: [
      "Gesture-based directional control",
      "Wireless RF transmitter-receiver setup",
      "Motor driver circuit for robot chassis",
      "Calibration routine for gesture thresholds",
      "Report and full circuit diagram",
    ],
  },
];
