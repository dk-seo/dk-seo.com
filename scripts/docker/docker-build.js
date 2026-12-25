'use strict';

const { execFileSync } = require('child_process');
const version = require('../version.js');

const imageName = 'dk-seo';

execFileSync('docker', ['build', '-t', `${imageName}:latest`, '-t', `${imageName}:${version}`, '.'], {
    stdio: 'inherit',
});
