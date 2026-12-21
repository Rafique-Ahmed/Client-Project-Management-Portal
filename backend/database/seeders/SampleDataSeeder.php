<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;

class SampleDataSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('tasks')->delete();
        DB::table('projects')->delete();
        DB::table('clients')->delete();
        DB::table('users')->delete();

        DB::table('users')->insert([
            ['name' => 'John Doe', 'email' => 'john@example.com', 'password' => '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'remember_token' => Str::random(10), 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'Jane Smith', 'email' => 'jane@example.com', 'password' => '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'remember_token' => Str::random(10), 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'Bob Johnson', 'email' => 'bob@example.com', 'password' => '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'remember_token' => Str::random(10), 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
        ]);

        DB::table('clients')->insert([
            ['name' => 'Acme Corporation', 'email' => 'contact@acme.com', 'company' => 'Acme Corp', 'phone' => '+1-555-0101', 'address' => '123 Main St, New York, NY 10001', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'Tech Solutions Inc', 'email' => 'info@techsolutions.com', 'company' => 'Tech Solutions', 'phone' => '+1-555-0102', 'address' => '456 Oak Ave, San Francisco, CA 94102', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'Global Enterprises', 'email' => 'hello@globalent.com', 'company' => 'Global Ent', 'phone' => '+1-555-0103', 'address' => '789 Pine Rd, Chicago, IL 60601', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'StartupXYZ', 'email' => 'founder@startupxyz.com', 'company' => 'StartupXYZ Inc', 'phone' => '+1-555-0104', 'address' => '321 Maple Dr, Austin, TX 78701', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['name' => 'Mega Corp', 'email' => 'admin@megacorp.com', 'company' => 'Mega Corp', 'phone' => '+1-555-0105', 'address' => '555 Cedar Blvd, Seattle, WA 98101', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
        ]);

        DB::table('projects')->insert([
            ['client_id' => 1, 'name' => 'Website Redesign', 'description' => 'Complete redesign of company website', 'status' => 'active', 'start_date' => '2026-01-15', 'end_date' => '2026-06-30', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['client_id' => 2, 'name' => 'Mobile App Development', 'description' => 'iOS and Android mobile application', 'status' => 'planning', 'start_date' => '2026-02-01', 'end_date' => '2026-08-31', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['client_id' => 3, 'name' => 'E-commerce Platform', 'description' => 'Online store with payment integration', 'status' => 'active', 'start_date' => '2026-01-10', 'end_date' => '2026-05-15', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['client_id' => 4, 'name' => 'Dashboard Analytics', 'description' => 'Business intelligence dashboard', 'status' => 'on_hold', 'start_date' => '2026-03-01', 'end_date' => '2026-09-30', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['client_id' => 5, 'name' => 'CRM System', 'description' => 'Customer relationship management system', 'status' => 'completed', 'start_date' => '2025-10-01', 'end_date' => '2026-03-15', 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
        ]);

        $statuses = ['todo', 'in_progress', 'completed'];
        for ($i = 1; $i <= 15; $i++) {
            DB::table('tasks')->insert([
                'project_id' => rand(1, 5),
                'title' => 'Task #' . $i . ' - Sample Task',
                'description' => 'This is a sample task description for project ' . rand(1, 5),
                'status' => $statuses[array_rand($statuses)],
                'due_date' => Carbon::now()->addDays(rand(1, 30))->format('Y-m-d'),
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ]);
        }

        $this->command->info('Sample data created successfully!');
        $this->command->info('- 3 Users');
        $this->command->info('- 5 Clients');
        $this->command->info('- 8 Projects');
        $this->command->info('- 15 Tasks');
    }
}