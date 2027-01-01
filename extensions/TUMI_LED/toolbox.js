/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_TUMI_LED_CATEGORY}" id="TUMI_LED_CATEGORY" colour="#9966FF" secondaryColour="#9966FF">
    <block type="tumiled_rgb" id="tumiled_rgb">
        <value name="R">
            <shadow type="math_uint8_number">
                <field name="NUM">255</field>
            </shadow>
        </value>
        <value name="G">
            <shadow type="math_uint8_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="B">
            <shadow type="math_uint8_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
    </block>

    <block type="tumiled_brightness" id="tumiled_brightness">
        <value name="VALUE">
            <shadow type="math_uint8_number">
                <field name="NUM">50</field>
            </shadow>
        </value>
    </block>

    <block type="tumiled_off" id="tumiled_off">
    </block>
</category>`;
}

exports = registerToolboxs;
