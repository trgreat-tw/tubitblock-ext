/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */

function getInterfaceTranslations () {
    return {
        "en": {
            "tumism.name": "TUMI SERVO MOTOR",
            "tumism.description": "For TU:Mi V2 Control board."
        },
        "zh-cn": {
            "tumism.name": "TUMI SERVO MOTOR",
            "tumism.description": "For TU:Mi V2 Control board."
        },
        "zh-tw": {
            "tumism.name": "TUMI SERVO MOTOR",
            "tumism.description": "For TU:Mi V2 Control board."
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "TUMI_SERVOMOTOR_CATEGORY": "SERVOMOTOR",
            "TUMI_SERVOMOTOR_RUN": "servo motor %1 to %2 deg",
            "TUMI_SERVOMOTOR_MS": "servo motor %1 PWM pulse %2 ms",
            "TUMI_SERVOMOTOR_S1": "1",
            "TUMI_SERVOMOTOR_S2": "2",
            "TUMI_SERVOMOTOR_S3": "3",
            "TUMI_SERVOMOTOR_S4": "4",
            "INIT_GUARD_TUMI_REQUIRED": "Place the \"TUMi initialization\" block under the \"when Arduino starts\" block."
        },
        "zh-cn": {
            "TUMI_SERVOMOTOR_CATEGORY": "伺服电机",
            "TUMI_SERVOMOTOR_RUN": "伺服电机 %1 转到 %2 度",
            "TUMI_SERVOMOTOR_MS": "伺服电机 %1 PWM 脉冲 %2 ms",
            "TUMI_SERVOMOTOR_S1": "1",
            "TUMI_SERVOMOTOR_S2": "2",
            "TUMI_SERVOMOTOR_S3": "3",
            "TUMI_SERVOMOTOR_S4": "4",
            "INIT_GUARD_TUMI_REQUIRED": "请在Arduino启动的积木底下放置\"TUMi 初始化\"积木"
        },
        "zh-tw": {
            "TUMI_SERVOMOTOR_CATEGORY": "伺服馬達",
            "TUMI_SERVOMOTOR_RUN": "伺服馬達 %1 轉到 %2 度",
            "TUMI_SERVOMOTOR_MS": "伺服馬達 %1 PWM 脈衝訊號 %2 ms",
            "TUMI_SERVOMOTOR_S1": "1",
            "TUMI_SERVOMOTOR_S2": "2",
            "TUMI_SERVOMOTOR_S3": "3",
            "TUMI_SERVOMOTOR_S4": "4",
            "INIT_GUARD_TUMI_REQUIRED": "請在Arduino啟動的積木底下放置\"TUMi 初始化\"積木"
        }
    };
    Object.keys(messages).forEach(function (locale) {
        if (!Blockly.ScratchMsgs.locales[locale]) Blockly.ScratchMsgs.locales[locale] = {};
        Object.assign(Blockly.ScratchMsgs.locales[locale], messages[locale]);
    });

    return Blockly;
}

if (typeof module !== 'undefined') {
    module.exports = {getInterfaceTranslations};
}
exports = registerScratchExtensionTranslations;
exports = registerBlocksMessages;
