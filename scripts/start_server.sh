### execute for finding security issues #####

# git clone https://github.com/awslabs/git-secrets
# cd git-secrets
# sudo apt instll -y make
# make install
# cd ../
git secrets --install

# Add support for AWS secret scan
git secrets --register-aws

# Add patterns
git secrets --add -l 'API_KEY:'
git secrets --add -l 'API_KEY'
git secrets --add -l '"API_KEY":'
git secrets --add -l 'JWT_SECRET:'
git secrets --add -l '"JWT_SECRET":'
git secrets --add -l 'MONGO_URL:'
git secrets --add -l '"MONGO_URL":'
git secrets --add -l 'AWS_SES_REGION:'
git secrets --add -l '"AWS_SES_REGION":'
git secrets --add -l 'AWS_S3_LINK:'
git secrets --add -l '"AWS_S3_LINK":'
git secrets --add -l 'AWS_BUCKET:'
git secrets --add -l '"AWS_BUCKET":'
git secrets --add -l 'SERVERKEY:'
git secrets --add -l '"SERVERKEY":'
#git secrets --add --allowed '"src/assets/images/*:.*"'
git secrets --add --allowed 'scripts/afterInstall.sh:.*'
git secrets --add --allowed 'bitbucket-pipelines.yml:.*'
git secrets --add --allowed 'src/configs/translations/locale/de.json:.*'
git secrets --add --allowed 'src/configs/translations/locale/en.json:.*'
git secrets --add --allowed 'package.json:.*'
git secrets --add --allowed 'src/assets/images/logoScannatics.svg:.*'

git secrets --add -l 'AKIA[0-9A-Z]{20}:'
git secrets --add -l '"AKIA[0-9A-Z]{20}":'
git secrets --add  "'[0-9a-zA-Z@#$%^!&+=.\-_:*]{20,200}'"
git secrets --add  '"[0-9a-zA-Z@#$%^!&+=.\-_:*]{20,200}"'
git secrets --add  '[0-9a-zA-Z@#$%^!&+=.\-_:*]{20,200}'

git secrets --add -a 'add'


# Scan the latest git push
git secrets --scan
if [ $? -eq 0 ]; then
	echo "git secrets --scan OK"
else
	echo "git secrets --scan FAIL"
	exit 1
fi
########### ends here ##########:

rm -rf git-secrets
rm -rf node_modules
rm -rf logs
mkdir uploads
zip -r latest *
