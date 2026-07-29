Dev Environment on Ubuntu 24 LTS.

1. ensure old versions are removed to avoid binary conflicts
```console
sudo apt remove nodejs npm -y
sudo apt autoremove -y
```
2. follow instructions at https://github.com/nvm-sh/nvm to install nvm (Node Version Manager)
3. Install latest Node.js LTS version (includes npm - Node Package Manager)
```console
nvm install --lts
```
4. check installed versions
```console
nvm -v
node -v
npm -v
```