/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */

function getInterfaceTranslations () {
    return {
        "en": {
            "tumim.name": "TUMI MOTOR",
            "tumim.description": "For TU:Mi V2 Control board."
        },
        "zh-cn": {
            "tumim.name": "TUMI MOTOR",
            "tumim.description": "For TU:Mi V2 Control board."
        },
        "zh-tw": {
            "tumim.name": "TUMI MOTOR",
            "tumim.description": "For TU:Mi V2 Control board."
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "TUMI_MOTOR_CATEGORY": "MOTOR",
            "TUMI_MOTOR_RUN": "motor %1 speed %2",
            "TUMI_MOTOR_ALLRUN": "all motor run M1 %1 M2 %2 M3 %3 M4 %4",
            "TUMI_MOTOR_STOP": "all motor stop",
            "TUMI_MOTOR_BRAKE": "all motor brake",
            "TUMI_MOTOR_OFF": "all motor off",
            "TUMI_MOTOR_M1": "M1",
            "TUMI_MOTOR_M2": "M2",
            "TUMI_MOTOR_M3": "M3",
            "TUMI_MOTOR_M4": "M4",
            "INIT_GUARD_TUMI_REQUIRED": "Place the \"TUMi initialization\" block under the \"when Arduino starts\" block."
        },
        "zh-cn": {
            "TUMI_MOTOR_CATEGORY": "电机",
            "TUMI_MOTOR_RUN": "电机 %1 速度 %2",
            "TUMI_MOTOR_ALLRUN": "所有电机 M1 %1 M2 %2 M3 %3 M4 %4",
            "TUMI_MOTOR_STOP": "停止所有电机",
            "TUMI_MOTOR_BRAKE": "刹停所有电机",
            "TUMI_MOTOR_OFF": "关闭所有电机",
            "TUMI_MOTOR_M1": "M1",
            "TUMI_MOTOR_M2": "M2",
            "TUMI_MOTOR_M3": "M3",
            "TUMI_MOTOR_M4": "M4",
            "INIT_GUARD_TUMI_REQUIRED": "请在Arduino启动的积木底下放置\"TUMi 初始化\"积木"
        },
        "zh-tw": {
            "TUMI_MOTOR_CATEGORY": "馬達",
            "TUMI_MOTOR_RUN": "馬達 %1 速度 %2",
            "TUMI_MOTOR_ALLRUN": "控制馬達 M1 %1 M2 %2 M3 %3 M4 %4",
            "TUMI_MOTOR_STOP": "停止所有馬達",
            "TUMI_MOTOR_BRAKE": "煞停所有馬達",
            "TUMI_MOTOR_OFF": "關閉所有馬達",
            "TUMI_MOTOR_M1": "M1",
            "TUMI_MOTOR_M2": "M2",
            "TUMI_MOTOR_M3": "M3",
            "TUMI_MOTOR_M4": "M4",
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
