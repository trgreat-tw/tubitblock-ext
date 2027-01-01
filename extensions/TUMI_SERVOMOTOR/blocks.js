/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const color = '#BA324F';
    const secondaryColour = '#BA324F';

    Blockly.Blocks.tumiservomotor_run = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_SERVOMOTOR_RUN,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'SMOTOR',
                        options: [
                            [Blockly.Msg.TUMI_SERVOMOTOR_S1, 'S1'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S2, 'S2'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S3, 'S3'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S4, 'S4']
                        ]
                    },
                    {
                        type: 'input_value',
                        name: 'DEG'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumiservomotor_ms = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_SERVOMOTOR_MS,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'SMOTOR',
                        options: [
                            [Blockly.Msg.TUMI_SERVOMOTOR_S1, 'S1'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S2, 'S2'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S3, 'S3'],
                            [Blockly.Msg.TUMI_SERVOMOTOR_S4, 'S4']
                        ]
                    },
                    {
                        type: 'input_value',
                        name: 'MS'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
