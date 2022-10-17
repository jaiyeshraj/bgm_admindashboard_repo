sudo apt purge nodejs -y
sudo apt autoremove -y
sudo apt-get install curl -y
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install nodejs -y

sudo npm install --global yarn

#!/bin/bash
cd /home/ubuntu/
rm -rf bgm_admindashboard
