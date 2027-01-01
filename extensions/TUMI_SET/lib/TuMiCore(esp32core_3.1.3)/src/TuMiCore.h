/*
  ============================================
   Company   : 東業創新科技有限公司 × 鴻兔科技
   Author    : xun
   Website   : https://trgreat.com/
   Email     : hr_user@trgreat.com
   Date      : 2026-11-26
   Version   : v1.0.0
  ============================================

  File       : TuMiCore.h
  Description: TuMiCore 函式庫標頭檔 (TUMi 相撲 MINI 控制板)
               - 提供 4 顆直流馬達、4 顆伺服馬達
                 與 WS2812 LED 的 API 定義
               - 由 TuBitCore v3.1.2 精簡而來
                 (移除編碼器 / PID 閉迴路)
*/

#pragma once
#include <Arduino.h>

// ===== Constants & Types =====
#define SERVOMIN  500
#define SERVOMAX  2000

#define TUMI_LED_PIN  14   // WS2812 資料腳位

typedef enum {
    M1 = 1,
    M2 = 2,
    M3 = 3,
    M4 = 4,
}MotorNum;

typedef enum {
    S1 = 1,
    S2 = 2,
    S3 = 3,
    S4 = 4,
}ServoNum;

class Adafruit_PWMServoDriver;

class TuMiCore {
public:
  TuMiCore();
  ~TuMiCore();

  // Setup
  void init();

  // Servo (S1~S4)
  void setServoPulseMs(ServoNum num, float ms);
  void setServoAngle(ServoNum num, int deg);

  // DC motors (open-loop PWM)
  void setMotorPwm(MotorNum id, int pwm);                        // 單顆馬達控制, pwm -255~0~255
  void setMotorsPwm(double m1, double m2, double m3, double m4); // 4 顆馬達控制
  void stopAllMotors();    // 全部停止 (4 顆 PWM = 0)
  void offAllMotors();     // 全部關閉 (輸出關閉, 馬達自由滑行)
  void brakeAllMotors();   // 煞停 (4 顆馬達短路煞車鎖住)
  void offMotor(MotorNum id);    // 單顆關閉
  void brakeMotor(MotorNum id);  // 單顆煞停

  // WS2812 LED (GPIO14)
  void setLed(uint8_t r, uint8_t g, uint8_t b);
  void setLedColor(uint32_t rgb);          // 0xRRGGBB
  void setLedBrightness(uint8_t value);    // 0~255, 預設 50
  void ledOff();

  // Robot math / utils
  double getMaxVelocity(const double motors[4]) const;
  double averageSpeed(const double motors[4], double ref) const;
  static double toPolar(double x, double y, int component);      // 0:radius, 1:angle
  static double toCartesian(double r, double theta, int axis);   // 0:x, 1:y

private:
  // Pin/Channel maps (decl in .h, def in .cpp)
  static const int TM_MA[4];
  static const int TM_MB[4];
  static const int TM_ServoMotor[4];

  void showLed();

  struct Impl; Impl* impl;
};
