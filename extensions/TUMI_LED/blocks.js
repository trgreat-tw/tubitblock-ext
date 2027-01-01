/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const color = '#9966FF';
    const secondaryColour = '#9966FF';

    Blockly.Blocks.tumiled_rgb = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_LED_RGB,
                args0: [
                    {
                        type: 'input_value',
                        name: 'R'
                    },
                    {
                        type: 'input_value',
                        name: 'G'
                    },
                    {
                        type: 'input_value',
                        name: 'B'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumiled_brightness = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_LED_BRIGHTNESS,
                args0: [
                    {
                        type: 'input_value',
                        name: 'VALUE'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumiled_off = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_LED_OFF,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
