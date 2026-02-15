$password = "8890"
$server = "capadpi@10.0.0.47"

# Create expect-like script for password input
$passwordSecure = ConvertTo-SecureString $password -AsPlainText -Force

Write-Host "Transferring file to server..."
echo y | pscp -pw $password nutriapp.tar.gz ${server}:~/

Write-Host "Extracting and deploying on server..."
$commands = @"
cd ~
tar -xzf nutriapp.tar.gz
cd capad_nutriapp || mkdir capad_nutriapp && cd capad_nutriapp && tar -xzf ~/nutriapp.tar.gz --strip-components=0
docker-compose down
docker-compose up -d --build
docker-compose logs --tail=50
"@

echo y | plink -pw $password $server $commands
