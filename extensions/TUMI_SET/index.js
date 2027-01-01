const tumiset = formatMessage => ({
    name: formatMessage({
        id: 'tumiset.name',
        default: 'TUMI SET'
    }),
    extensionId: 'tumiset',

    version: '1.0.0',
    supportDevice: ['arduinoEsp32'],
    author: 'HUNG TU 鴻兔科技',
    iconURL: `assets/TUMI.jpg`,
    description: formatMessage({
        id: 'tumiset.description',
        default: 'For TU:Mi V2 Control board.'
    }),
    featured: true,
    hide: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    library: 'lib',
    official: true,
    tags: ['kit'],
    helpLink: 'https://www.trgreat.com'
});

module.exports = tumiset;
