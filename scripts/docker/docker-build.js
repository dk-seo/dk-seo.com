'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const distIndexPath = path.resolve(__dirname, '../../dist/dk-seo/index.html');
if (!fs.existsSync(distIndexPath)) {
    console.error('Missing build output (dist/dk-seo/index.html). Run "npm run build" first.');
    process.exit(1);
}

const version = require('../version.js');

const imageName = 'dk-seo';

execFileSync('docker', ['build', '-t', `${imageName}:latest`, '-t', `${imageName}:${version}`, '.'], {
    stdio: 'inherit',
});
