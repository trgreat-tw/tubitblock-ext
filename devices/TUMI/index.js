const TUMi = formatMessage => ({
    name: formatMessage({
        id: 'tumi.name',
        default: 'TU:Mi V2'
    }),
    deviceId: 'tumi_esp32',
    manufactor: '鴻兔科技',
    learnMore: 'https://www.trgreat.com/', // A link you can learn more about the device
    typeList: ['arduino'],
    iconURL: 'assets/TUMI.png',
    description: formatMessage({
        id: 'tumi.description',
        default: '由鴻兔科技生產製造的相撲機器人 MINI 控制板。'
    }),
    featured: true,
    disabled: false,
    bluetoothRequired: false,
    serialportRequired: true,
    pnpidList: [
        'USB\\VID_10C4&PID_EA60', // CP2102
        'USB\\VID_1A86&PID_7523' // CH340
    ],
    connectionIconURL: 'assets/TUMI-illustration.svg',
    connectionSmallIconURL: 'assets/TUMI-small.svg',
    translations: 'translations.js',
    programMode: ['upload'],
    defaultProgramMode: 'upload',
    programLanguage: ['block', 'c'],
    tags: ['kit'],
    helpLink: ''
});

const TUMiArduino = formatMessage => {
    const device = TUMi(formatMessage);
    device.defaultBaudRate = '115200';
    device.deviceId = 'tumi_arduinoEsp32';
    device.programMode = ['realtime', 'upload'];
    device.deviceExtensions = ['tumiset', 'tumim', 'tumism', 'tumiled'];
    device.deviceExtensionsCompatible = 'arduinoEsp32';
    device.hide = true;
    return device;
};

const TUMiMicroPython = formatMessage => {
    const device = TUMi(formatMessage);
    device.defaultBaudRate = '115200';
    device.deviceId = 'tumi_microPythonEsp32';
    device.programMode = ['upload'];
    device.deviceExtensions = [];
    device.deviceExtensionsCompatible = 'microPythonEsp32';
    device.hide = true;
    return device;
};

module.exports = formatMessage => ([
    TUMi(formatMessage),
    TUMiArduino(formatMessage),
    TUMiMicroPython(formatMessage)
]);
