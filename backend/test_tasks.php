<?php

require_once __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Task;

$tasks = Task::all();
echo "Total tasks: " . $tasks->count() . "\n";

foreach ($tasks as $task) {
    echo "Task ID: " . $task->id . ", Project ID: " . $task->project_id . ", Title: " . $task->title . "\n";
}