/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */

function getInterfaceTranslations () {
    return {
        "en": {
            "tumi.name": "TU:Mi V2",
            "tumi.description": "Sumo robot MINI control board manufactured by Trgreat."
        },
        "ru": {
            "tumi.name": "TU:Mi V2",
            "tumi.description": "Sumo robot MINI control board manufactured by Trgreat."
        },
        "zh-cn": {
            "tumi.name": "TU:Mi V2",
            "tumi.description": "由鸿兔科技生产制造的相扑机器人 MINI 控制板。"
        },
        "zh-tw": {
            "tumi.name": "TU:Mi V2",
            "tumi.description": "由鴻兔科技生產製造的相撲機器人 MINI 控制板。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    return Blockly;
}

if (typeof module !== 'undefined') {
    module.exports = {getInterfaceTranslations};
}
exports = registerScratchExtensionTranslations;
exports = registerBlocksMessages;
