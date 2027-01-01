/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const color = '#FF6700';
    const secondaryColour = '#FF6700';

    Blockly.Blocks.tumimotor_run = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_MOTOR_RUN,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'NMOTOR',
                        options: [
                            [Blockly.Msg.TUMI_MOTOR_M1, 'M1'],
                            [Blockly.Msg.TUMI_MOTOR_M2, 'M2'],
                            [Blockly.Msg.TUMI_MOTOR_M3, 'M3'],
                            [Blockly.Msg.TUMI_MOTOR_M4, 'M4']
                        ]
                    },
                    {
                        type: 'input_value',
                        name: 'SPEED'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumimotor_allrun = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_MOTOR_ALLRUN,
                args0: [
                    {
                        type: 'input_value',
                        name: 'M1S'
                    },
                    {
                        type: 'input_value',
                        name: 'M2S'
                    },
                    {
                        type: 'input_value',
                        name: 'M3S'
                    },
                    {
                        type: 'input_value',
                        name: 'M4S'
                    }
                ],
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumimotor_stopm = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_MOTOR_STOP,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumimotor_brake = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_MOTOR_BRAKE,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.tumimotor_off = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.TUMI_MOTOR_OFF,
                colour: color,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
