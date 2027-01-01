/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_TUMI_MOTOR_CATEGORY}" id="TUMI_MOTOR_CATEGORY" colour="#FF6700" secondaryColour="#FF6700">
    <block type="tumimotor_run" id="tumimotor_run">
        <value name="SPEED">
            <shadow type="math_int9_number">
                <field name="NUM">255</field>
            </shadow>
        </value>
    </block>

    <block type="tumimotor_allrun" id="tumimotor_allrun">
        <value name="M1S">
            <shadow type="math_int9_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="M2S">
            <shadow type="math_int9_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="M3S">
            <shadow type="math_int9_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="M4S">
            <shadow type="math_int9_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
    </block>

    <block type="tumimotor_stopm" id="tumimotor_stopm">
    </block>

    <block type="tumimotor_brake" id="tumimotor_brake">
    </block>

    <block type="tumimotor_off" id="tumimotor_off">
    </block>
</category>`;
}

exports = registerToolboxs;
