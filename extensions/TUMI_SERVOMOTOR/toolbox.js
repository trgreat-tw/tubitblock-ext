/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_TUMI_SERVOMOTOR_CATEGORY}" id="TUMI_SERVOMOTOR_CATEGORY" colour="#BA324F" secondaryColour="#BA324F">
    <block type="tumiservomotor_run" id="tumiservomotor_run">
        <value name="DEG">
            <shadow type="math_number">
                <field name="NUM">90</field>
            </shadow>
        </value>
    </block>

    <block type="tumiservomotor_ms" id="tumiservomotor_ms">
        <value name="MS">
            <shadow type="math_number">
                <field name="NUM">1.5</field>
            </shadow>
        </value>
    </block>
</category>`;
}

exports = registerToolboxs;
