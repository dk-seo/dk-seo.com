'use strict';

const { execFileSync } = require('child_process');

const imageName = 'dk-seo';
const PORT = '4400';
const backendUrl = process.env.SB_CLEAN_BLOG_NODE_URL ?? '';

const isRunning = execFileSync(
    'docker',
    ['ps', '-a', '-q', '-f', `name=^/${imageName}$`],
    { encoding: 'utf8' }
).trim();

if (isRunning) {
    execFileSync('docker', ['rm', '-f', imageName], { stdio: 'inherit' });
}

execFileSync(
    'docker',
    [
        'run',
        '-d',
        '-p',
        `${PORT}:80`,
        '--env',
        `SB_CLEAN_BLOG_NODE_URL=${backendUrl}`,
        '--env',
        'DEMO_ENABLED=false',
        '--name',
        imageName,
        `${imageName}:latest`,
    ],
    { stdio: 'inherit' }
);
execFileSync('docker', ['ps'], { stdio: 'inherit' });

console.log(`\n\n### INFO: ${imageName} is running at:\n\n\thttp://localhost:${PORT}\n`);
