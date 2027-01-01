/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */

function getInterfaceTranslations () {
    return {
        "en": {
            "tumiset.name": "TUMI SET",
            "tumiset.description": "For TU:Mi V2 Control board."
        },
        "zh-cn": {
            "tumiset.name": "TUMI SET",
            "tumiset.description": "For TU:Mi V2 Control board."
        },
        "zh-tw": {
            "tumiset.name": "TUMI SET",
            "tumiset.description": "For TU:Mi V2 Control board."
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "TUMI_SET_CATEGORY": "TU:Mi",
            "TUMI_SET": "TUMi SET",
            "INIT_GUARD_TUMI_REQUIRED": "Place the \"TUMi initialization\" block under the \"when Arduino starts\" block."
        },
        "zh-cn": {
            "TUMI_SET_CATEGORY": "TU:Mi",
            "TUMI_SET": "TUMi 初始化",
            "INIT_GUARD_TUMI_REQUIRED": "请在Arduino启动的积木底下放置\"TUMi 初始化\"积木"
        },
        "zh-tw": {
            "TUMI_SET_CATEGORY": "TU:Mi",
            "TUMI_SET": "TUMi 初始化",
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
