<?php

require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Client;

$client = Client::first();
echo "Client name: " . $client->name . "\n";
echo "Projects count: " . $client->projects()->count() . "\n";
echo "Success!\n";