/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */

function getInterfaceTranslations () {
    return {
        "en": {
            "tumiled.name": "TUMI LED",
            "tumiled.description": "For TU:Mi V2 Control board."
        },
        "zh-cn": {
            "tumiled.name": "TUMI LED",
            "tumiled.description": "For TU:Mi V2 Control board."
        },
        "zh-tw": {
            "tumiled.name": "TUMI LED",
            "tumiled.description": "For TU:Mi V2 Control board."
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "TUMI_LED_CATEGORY": "LED",
            "TUMI_LED_RGB": "LED color R %1 G %2 B %3",
            "TUMI_LED_BRIGHTNESS": "LED brightness %1",
            "TUMI_LED_OFF": "LED off",
            "INIT_GUARD_TUMI_REQUIRED": "Place the \"TUMi initialization\" block under the \"when Arduino starts\" block."
        },
        "zh-cn": {
            "TUMI_LED_CATEGORY": "LED 灯",
            "TUMI_LED_RGB": "LED 灯颜色 红 %1 绿 %2 蓝 %3",
            "TUMI_LED_BRIGHTNESS": "LED 灯亮度 %1",
            "TUMI_LED_OFF": "关闭 LED 灯",
            "INIT_GUARD_TUMI_REQUIRED": "请在Arduino启动的积木底下放置\"TUMi 初始化\"积木"
        },
        "zh-tw": {
            "TUMI_LED_CATEGORY": "LED 燈",
            "TUMI_LED_RGB": "LED 燈顏色 紅 %1 綠 %2 藍 %3",
            "TUMI_LED_BRIGHTNESS": "LED 燈亮度 %1",
            "TUMI_LED_OFF": "關閉 LED 燈",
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
