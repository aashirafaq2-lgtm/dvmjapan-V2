const { execSync } = require('child_process');

try {
    console.log('Current Remotes:');
    console.log(execSync('git remote -v').toString());

    console.log('Removing origin...');
    try { execSync('git remote remove origin'); } catch (e) { }

    console.log('Adding new origin...');
    execSync('git remote add origin https://github.com/tradendrive-collab/Dvmjapan.git');

    console.log('New Remotes:');
    console.log(execSync('git remote -v').toString());

    console.log('Pushing...');
    execSync('git push -u origin main --force');
    console.log('Success!');
} catch (error) {
    console.error('Error:', error.message);
    if (error.stdout) console.log('Stdout:', error.stdout.toString());
    if (error.stderr) console.log('Stderr:', error.stderr.toString());
}
