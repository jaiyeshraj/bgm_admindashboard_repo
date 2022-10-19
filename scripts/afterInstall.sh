cd /home/ubuntu/bgm_admin

buildCommand=$(cat ./package.json \
  | grep build \
  | head -1 \
  | awk -F: '{ print $2 }' \
  | sed 's/[",]//g')

buildCommand=$(echo "$buildCommand" | tr -s " ")
buildCommand=${buildCommand%% }
buildCommand=${buildCommand## }

startStr="GENERATE_SOURCEMAP=false"
if [[ $buildCommand == *"$startStr"*  ]];
then
    echo "String starts with GENERATE_SOURCEMAP=false"
else
    echo "String does not starts with GENERATE_SOURCEMAP=false"
	exit 1
fi

yarn 
cp -a //home/ubuntu/node_services/.env /home/ubuntu/bgm_admin
yarn build
cp -a //home/ubuntu/node_services/.htaccess /var/www/html

cd /home/ubuntu/bgm_admin
cp -a //home/ubuntu/bgm_admin/dist/. /var/www/html/
### copy htaccess into html file###
